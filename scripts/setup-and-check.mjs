// One-time setup + safety check. Run with: npm run setup
//
// 1. Creates the parent login for ADMIN_EMAIL and adds it to the admins list.
// 2. Tests the database rules as a random visitor and prints PASS/FAIL for each.
//
// Needs these in .env.local: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY,
// SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAIL.

import { createClient } from "@supabase/supabase-js";

const { VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: anonKey, SUPABASE_SERVICE_ROLE_KEY: serviceKey } = process.env;
const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
if (!url || !anonKey || !serviceKey || !adminEmail) {
  console.error("Missing settings. Add VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY and ADMIN_EMAIL to .env.local");
  process.exit(1);
}

const admin = createClient(url, serviceKey);
const anon = createClient(url, anonKey);

// 1. Parent login
const created = await admin.auth.admin.createUser({ email: adminEmail, email_confirm: true });
if (created.error && !/already/i.test(created.error.message)) {
  console.error("Couldn't create the parent login:", created.error.message);
  process.exit(1);
}
const listed = await admin.from("admins").upsert({ email: adminEmail });
if (listed.error) {
  console.error("Couldn't add the parent to the admins list:", listed.error.message);
  process.exit(1);
}
console.log(`Parent login ready for ${adminEmail}`);

// 2. Rule checks
let failed = 0;
const check = (label, ok) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}`);
  if (!ok) failed++;
};
const TEST = "SETUP CHECK";

const pledge = await anon.from("gifts").insert({ name: TEST, amount: 5, activity_id: "setup-check", method: "zelle" });
check("Visitors can add a pledge", !pledge.error);

const fake = await anon.from("gifts").insert({ name: TEST, amount: 5, activity_id: "setup-check", method: "zelle", status: "confirmed" });
check("Visitors can't add a gift as confirmed", !!fake.error);

const raw = await anon.from("gifts").select("*");
check("Visitors can't read the private gift list", !!raw.error || raw.data.length === 0);

const wall = await anon.from("wall").select("*").eq("name", TEST);
check("Visitors can read the public wall", !wall.error && wall.data.length > 0);

const editWall = await anon.from("wall").update({ status: "confirmed" }).eq("name", TEST).select();
check("Visitors can't confirm gifts through the wall", !!editWall.error || editWall.data.length === 0);

const delWall = await anon.from("wall").delete().eq("name", TEST).select();
check("Visitors can't delete gifts through the wall", !!delWall.error || delWall.data.length === 0);

const admins = await anon.from("admins").select("*");
check("Visitors can't see who the parents are", !!admins.error || admins.data.length === 0);

await admin.from("gifts").delete().eq("name", TEST);
console.log(failed ? `\n${failed} check(s) failed. Don't share the page until they pass.` : "\nAll checks passed.");
process.exit(failed ? 1 : 0);
