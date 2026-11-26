// Gift storage.
//
// SHARED MODE (live site): when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set,
// gifts live in Supabase and every visitor sees the same bars and wall.
// PREVIEW MODE: with no keys, gifts are saved in this browser only, so you can
// click through the flow on your own computer.
//
// The page only calls the exported functions below, so either mode works the same.

import { useSyncExternalStore } from "react";
import { createClient, type Session } from "@supabase/supabase-js";
import { DEMO_GIFTS, FUNDRAISER } from "../config/fundraiser";

export type Method = "card" | "cashapp" | "venmo" | "zelle";
export type Status = "pledged" | "confirmed";

export interface Gift {
  id: string;
  name: string;
  /** 0 on the public wall when the giver hid their amount. */
  amount: number;
  activityId: string;
  method?: Method;
  status: Status;
  showAmount: boolean;
  message?: string;
  createdAt: number;
}

export interface Totals {
  confirmed: number;
  pledged: number;
}

interface State {
  gifts: Gift[];
  totals: Record<string, Totals>;
  admin: Gift[];
  session: Session | null;
  loaded: boolean;
  error: string;
}

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const supabase = url && anonKey ? createClient(url, anonKey, { auth: { flowType: "pkce" } }) : null;
export const isShared = !!supabase;

const listeners = new Set<() => void>();
let state: State = { gifts: [], totals: {}, admin: [], session: null, loaded: false, error: "" };

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export function useStore(): State {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
}

export const useGifts = () => useStore().gifts;

export function totalsFor(totals: Record<string, Totals>, activityId: string): Totals {
  return totals[activityId] ?? { confirmed: 0, pledged: 0 };
}

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/* ------------------------------------------------------------------ */
/* Preview mode: this browser only                                     */
/* ------------------------------------------------------------------ */

const KEY = import.meta.env.VITE_DEMO === "1" ? "kid-quest-demo-v1" : "kid-quest-gifts-v1";

function seed(): Gift[] {
  // `npm run demo` turns on sample gifts locally (for screenshots) without the preview strip.
  if (!FUNDRAISER.demoMode && import.meta.env.VITE_DEMO !== "1") return [];
  const now = Date.now();
  return DEMO_GIFTS.map((g, i) => ({ ...g, id: `demo-${i}`, createdAt: now - i * 3_600_000 }));
}

function localLoad(): Gift[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Gift[];
  } catch {
    /* storage blocked */
  }
  return seed();
}

function sumTotals(gifts: Gift[]): Record<string, Totals> {
  const out: Record<string, Totals> = {};
  for (const g of gifts) {
    const t = (out[g.activityId] ??= { confirmed: 0, pledged: 0 });
    t[g.status] += g.amount;
  }
  return out;
}

function localCommit(gifts: Gift[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(gifts));
  } catch {
    /* still works for this visit */
  }
  set({ gifts, admin: gifts, totals: sumTotals(gifts), loaded: true });
}

/* ------------------------------------------------------------------ */
/* Shared mode: Supabase                                               */
/* ------------------------------------------------------------------ */

interface Row {
  id: string;
  name: string;
  amount: number | null;
  show_amount: boolean;
  activity_id: string;
  status: Status;
  message: string | null;
  created_at: string;
  method?: Method;
}

const toGift = (r: Row): Gift => ({
  id: r.id,
  name: r.name,
  amount: r.amount ?? 0,
  showAmount: r.show_amount,
  activityId: r.activity_id,
  status: r.status,
  message: r.message ?? undefined,
  method: r.method,
  createdAt: new Date(r.created_at).getTime(),
});

export async function refresh() {
  if (!supabase) return;
  const [wall, totals] = await Promise.all([
    supabase.from("wall").select("*").order("created_at", { ascending: false }).limit(300),
    supabase.from("totals").select("*"),
  ]);
  if (wall.error || totals.error) {
    set({ loaded: true, error: "The wall didn't load. Refresh to try again." });
    return;
  }
  const t: Record<string, Totals> = {};
  for (const r of totals.data as { activity_id: string; confirmed: number; pledged: number }[]) {
    t[r.activity_id] = { confirmed: r.confirmed, pledged: r.pledged };
  }
  set({ gifts: (wall.data as Row[]).map(toGift), totals: t, loaded: true, error: "" });
  if (state.session) await refreshAdmin();
}

async function refreshAdmin() {
  if (!supabase) return;
  const { data, error } = await supabase.from("gifts").select("*").order("created_at", { ascending: false });
  if (!error) set({ admin: (data as Row[]).map(toGift) });
}

/* ------------------------------------------------------------------ */
/* Actions the page calls                                              */
/* ------------------------------------------------------------------ */

export async function addGift(input: Omit<Gift, "id" | "createdAt">): Promise<void> {
  if (!supabase) {
    localCommit([{ ...input, id: crypto.randomUUID(), createdAt: Date.now() }, ...state.gifts]);
    return;
  }
  const { error } = await supabase.from("gifts").insert({
    name: input.name,
    amount: input.amount,
    activity_id: input.activityId,
    method: input.method,
    status: "pledged",
    show_amount: input.showAmount,
    message: input.message ?? null,
  });
  if (error) throw new Error("That didn't go through. Check your connection and try again.");
  await refresh();
}

export async function confirmGift(id: string) {
  if (!supabase) return localCommit(state.gifts.map((g) => (g.id === id ? { ...g, status: "confirmed" } : g)));
  await supabase.from("gifts").update({ status: "confirmed" }).eq("id", id);
  await refresh();
}

export async function removeGift(id: string) {
  if (!supabase) return localCommit(state.gifts.filter((g) => g.id !== id));
  await supabase.from("gifts").delete().eq("id", id);
  await refresh();
}

export function resetToSamples() {
  if (!supabase) localCommit(seed());
}

export async function sendLoginLink(email: string): Promise<string | null> {
  if (!supabase) return null;
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false, emailRedirectTo: `${location.origin}/admin` },
  });
  return error ? "That email can't sign in here." : null;
}

export async function signOut() {
  await supabase?.auth.signOut();
  set({ session: null, admin: [] });
}

/* ------------------------------------------------------------------ */
/* Start up                                                            */
/* ------------------------------------------------------------------ */

if (supabase) {
  supabase.auth.getSession().then(({ data }) => {
    set({ session: data.session });
    refresh();
  });
  supabase.auth.onAuthStateChange((_e, session) => {
    set({ session });
    if (session) refreshAdmin();
  });
  // Keep the bars fresh while the page is open.
  setInterval(() => document.visibilityState === "visible" && refresh(), 20_000);
  addEventListener("focus", () => refresh());
} else {
  localCommit(localLoad());
}
