// Observed changed-session recovery: an in-flight set saved by the 604054b app (pre-conversion fill-in records) opened in the new build.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const [url, seedFile, out] = process.argv.slice(2);
const { active } = JSON.parse(readFileSync(seedFile, "utf8"));
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1100, height: 900 } })).newPage();
await p.goto(url + "/"); await p.getByRole("button", { name: /Start practice/ }).first().waitFor();
await p.evaluate(async (active) => { const db = await new Promise((r) => { const q = indexedDB.open("nclex-bilingual-prep"); q.onsuccess = () => r(q.result); });
  const tx = db.transaction(["activeSession"], "readwrite"); tx.objectStore("activeSession").clear(); tx.objectStore("activeSession").put(active); await new Promise((r) => (tx.oncomplete = r)); db.close(); }, active);
await p.reload(); await p.getByRole("button", { name: /Continue set/ }).first().click();
await p.getByText(/This set needs recovery/).waitFor({ timeout: 10000 });
const t = await p.locator("main").innerText(); await p.screenshot({ path: out, fullPage: true });
assert.ok(t.includes("gap_50_bcc_12") && t.includes("gap_50_mc_13"), "both converted items listed");
assert.ok(!t.includes("gen_psi_batch2_05:"), "unchanged control item not listed");
console.log("PASS recovery screen lists gap_50_bcc_12 and gap_50_mc_13 (changed since the set), not the unchanged control\n" + t.split("\n").filter((l) => /recovery|changed|gap_50/.test(l)).join("\n"));
await b.close();
