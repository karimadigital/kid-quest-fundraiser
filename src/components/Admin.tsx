// Private page for the parent: confirm app gifts once the money shows up.
// Live site: only FUNDRAISER.adminEmail can sign in, and the database rules enforce it.
// Preview (no Supabase keys): open, and saved in this browser only.

import { useState } from "react";
import { FUNDRAISER, appNamesText } from "../config/fundraiser";
import { confirmGift, isShared, money, removeGift, resetToSamples, sendLoginLink, signOut, useStore } from "../lib/store";

const METHOD_LABEL: Record<string, string> = { card: "Card", cashapp: "Cash App", venmo: "Venmo", zelle: "Zelle" };
const nameOf = (id: string) => FUNDRAISER.activities.find((a) => a.id === id)?.name ?? id;

function SignIn() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const err = await sendLoginLink(email.trim());
    setBusy(false);
    if (err) setError(err);
    else setSent(true);
  }

  return (
    <main className="admin">
      <h1 className="section-title">Confirm gifts</h1>
      <form className="sticker admin-list give" onSubmit={submit}>
        {sent ? (
          <p>Check your email and tap the sign-in link. It brings you right back here.</p>
        ) : (
          <>
            <label className="field">
              <span>Your email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </label>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <button className="btn btn-accent btn-wide" disabled={busy}>
              {busy ? "Sending…" : "Email me a sign-in link"}
            </button>
          </>
        )}
      </form>
      <div className="admin-foot">
        <a className="btn btn-white" href="/">
          Back to the page
        </a>
      </div>
    </main>
  );
}

export default function Admin() {
  const { admin, session } = useStore();
  if (isShared && !session) return <SignIn />;

  const pledged = admin.filter((g) => g.status === "pledged");
  const confirmed = admin.filter((g) => g.status === "confirmed");

  return (
    <main className="admin">
      <h1 className="section-title">Confirm gifts</h1>
      <p className="section-sub">
        Check your {appNamesText()}. When a gift has arrived, tap Confirm and it fills the bar.
      </p>

      <section className="sticker admin-list" aria-labelledby="p-h">
        <h2 id="p-h">Waiting ({pledged.length})</h2>
        {pledged.length === 0 && <p className="muted">Nothing waiting. Nice.</p>}
        <ul>
          {pledged.map((g) => (
            <li key={g.id} className="admin-row">
              <div>
                <strong>{g.name}</strong> · {money(g.amount)} to {nameOf(g.activityId)}
                <div className="muted">
                  {g.method ? METHOD_LABEL[g.method] : ""} · {new Date(g.createdAt).toLocaleString()}
                  {g.message && <> · “{g.message}”</>}
                </div>
              </div>
              <div className="admin-actions">
                <button className="btn btn-accent" onClick={() => confirmGift(g.id)}>
                  Confirm
                </button>
                <button
                  className="link-btn"
                  onClick={() => {
                    if (confirm(`Remove ${g.name}'s pledge? It comes off the wall.`)) removeGift(g.id);
                  }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sticker admin-list" aria-labelledby="c-h">
        <h2 id="c-h">Confirmed ({confirmed.length})</h2>
        {confirmed.length === 0 && <p className="muted">No confirmed gifts yet.</p>}
        <ul>
          {confirmed.map((g) => (
            <li key={g.id} className="admin-row">
              <div>
                <strong>{g.name}</strong> · {money(g.amount)} to {nameOf(g.activityId)}
                <div className="muted">{g.method ? METHOD_LABEL[g.method] : ""}</div>
              </div>
              <button
                className="link-btn"
                onClick={() => {
                  if (confirm(`Remove ${g.name}'s gift? It comes off the wall and the bar.`)) removeGift(g.id);
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="admin-foot">
        <a className="btn btn-white" href="/">
          Back to the page
        </a>
        {isShared ? (
          <button className="link-btn light" onClick={signOut}>
            Sign out
          </button>
        ) : (
          FUNDRAISER.demoMode && (
            <button className="link-btn light" onClick={resetToSamples}>
              Reset sample gifts
            </button>
          )
        )}
      </div>
    </main>
  );
}
