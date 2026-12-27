// Old->new browser recovery check for the thoracentesis max 2->1 change (#240 r2).
// Phase A serves the 604054b build, seeds state produced by the 604054b app code, and checks the old app.
// Phase B serves the new build on the SAME origin (same port, same browser profile) and checks what the learner sees.
import assert from "node:assert/strict";
import { readFileSync, rmSync } from "node:fs";
import { spawn } from "node:child_process";
const playwright = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const { chromium } = playwright.chromium ? playwright : playwright.default;
const [oldDir, newDir, seedFile, outDir] = process.argv.slice(2);
const seed = JSON.parse(readFileSync(seedFile, "utf8"));
const PORT = 4191, BASE = `http://127.0.0.1:${PORT}`;
const T = "gpt_gap_jun12_fib_thoracentesis_assessment_01";
const serve = async (dir) => {
  const p = spawn("npx", ["vite", "preview", "--host", "127.0.0.1", "--port", String(PORT), "--strictPort"], { cwd: dir, stdio: "ignore", detached: true });
  for (let i = 0; i < 60; i++) { try { const r = await fetch(`${BASE}/build-info.json`); if (r.ok) return { p, info: await r.json() }; } catch {} await new Promise((r) => setTimeout(r, 500)); }
  throw new Error("server did not start");
};
const stop = async (s) => { try { process.kill(-s.p.pid); } catch {} await new Promise((r) => setTimeout(r, 1000)); };
const log = []; let checks = 0; let freshBrowser;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; log.push(`PASS ${msg}`); };
const prof = "/tmp/w45/thor/profile"; rmSync(prof, { recursive: true, force: true });
let s = await serve(oldDir);
log.push(`phase A server build-info ${JSON.stringify(s.info)}`);
let ctx = await chromium.launchPersistentContext(prof, { viewport: { width: 1280, height: 1000 } });
let page = ctx.pages()[0] ?? await ctx.newPage();
const errors = []; page.on("pageerror", (e) => errors.push(e.message));
try {
  await page.goto(`${BASE}/`);
  await page.getByRole("button", { name: /Start practice/ }).first().waitFor();
  await page.evaluate(async ({ record, active }) => {
    const db = await new Promise((resolve) => { const r = indexedDB.open("nclex-bilingual-prep"); r.onsuccess = () => resolve(r.result); });
    const tx = db.transaction(["completedSets", "activeSession"], "readwrite");
    tx.objectStore("activeSession").clear(); tx.objectStore("activeSession").put(active); tx.objectStore("completedSets").put(record);
    await new Promise((resolve) => (tx.oncomplete = resolve)); db.close();
  }, seed);
  await page.reload();
  const review = async (tag) => {
    await page.goto(`${BASE}/`);
    await page.locator(".last-set-entry").click();
    await page.getByText("Thoracentesis old completed").waitFor();
    for (const t of await page.locator(".summary-review-toggle").all()) await t.click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${outDir}/${tag}-completed-review.png`, fullPage: true });
    return page.locator("main").innerText();
  };
  let text = await review("A-old");
  ok(/2 of 3 points/.test(text), "A old app: completed set total 2 of 3 points (thoracentesis 1/2 + control 1/1)");
  ok(/1 of 2/.test(text), "A old app: thoracentesis entry shows 1 of 2");
  await page.goto(`${BASE}/`);
  await page.getByRole("button", { name: /Continue set/ }).first().click();
  await page.locator(".question-card").first().waitFor();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${outDir}/A-old-resume.png`, fullPage: true });
  text = await page.locator("main").innerText();
  ok(!/This set needs recovery/.test(text), "A old app: in-flight set resumes normally on the old build");
  ok((await page.locator(".question-card input").count()) === 2, "A old app: resumed item has 2 blanks");
  await ctx.close(); await stop(s);

  s = await serve(newDir);
  log.push(`phase B server build-info ${JSON.stringify(s.info)} (same origin ${BASE}, same profile)`);
  ctx = await chromium.launchPersistentContext(prof, { viewport: { width: 1280, height: 1000 } });
  page = ctx.pages()[0] ?? await ctx.newPage(); page.on("pageerror", (e) => errors.push(e.message));
  text = await review("B-new");
  ok(/2 of 3 points/.test(text), "B new app: completed set total still 2 of 3 points (denominator 2 kept for thoracentesis)");
  ok(/1 of 2/.test(text), "B new app: thoracentesis entry still shows its recorded 1 of 2");
  ok(/changed since this set/i.test(text), "B new app: thoracentesis entry is marked as changed since the set");
  await page.goto(`${BASE}/`);
  await page.getByRole("button", { name: /Continue set/ }).first().click();
  await page.getByText(/This set needs recovery/).waitFor({ timeout: 10000 });
  await page.screenshot({ path: `${outDir}/B-new-recovery.png`, fullPage: true });
  text = await page.locator("main").innerText();
  ok(text.includes(T), "B new app: recovery screen lists the thoracentesis item");
  // Fresh attempt on the new record (fresh profile, same new build): one blank, max 1.
  freshBrowser = await chromium.launch(); const fresh = await freshBrowser.newContext({ viewport: { width: 1280, height: 1000 } });
  page = await fresh.newPage(); page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`${BASE}/?dev=1`);
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("button", { name: "Open Preview Lab" }).click();
  await page.getByRole("button", { name: "Newest" }).click();
  await page.locator('.preview-controls label:has-text("Question") select').selectOption(T);
  const card = page.locator(".question-card").first(); await card.waitFor();
  ok((await card.locator("input").count()) === 1, "B new app: a new attempt shows one blank");
  await card.locator("input").first().fill("pneumothorax");
  await page.getByRole("button", { name: /Submit/ }).first().click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${outDir}/B-new-fresh-attempt.png`, fullPage: true });
  text = await page.locator("main").innerText();
  ok(/1 of 1|1\/1/.test(text) || /Full marks|Correct/.test(text), "B new app: new attempt scores out of 1 and the keyed term gets full marks");
  log.push(`fresh attempt result text: ${text.match(/.{0,40}(1 of 1|1\/1|Full marks|Correct).{0,40}/s)?.[0]?.replace(/\s+/g, " ")}`);
  assert.deepEqual(errors, [], "page errors");
} finally { await ctx.close().catch(() => {}); if (typeof freshBrowser !== "undefined") await freshBrowser.close().catch(() => {}); await stop(s); }
log.push(`PASS ${checks} checks`); console.log(log.join("\n"));
