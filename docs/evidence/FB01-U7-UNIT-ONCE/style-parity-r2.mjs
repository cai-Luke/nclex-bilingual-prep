// Computed-style and pixel parity of fill-in rows: fe91dc0 (label) vs r2 (div).
import { readFileSync, readdirSync } from "node:fs";
const pw = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const { chromium, devices } = pw.default ?? pw;
const banks = process.argv[2];
const qs = readdirSync(banks).filter((f) => f.endsWith(".json")).flatMap((f) => JSON.parse(readFileSync(`${banks}/${f}`, "utf8")).questions);
const items = qs.filter((q) => q.itemType === "fill_in_blank").map((q) => q.id);
const PROPS = ["display","gap","font-weight","font-size","color","grid-template-columns","width","height","padding","margin","line-height"];
const snap = async (base, ctxOpts, lang) => {
  const b = await chromium.launch(); const page = await (await b.newContext(ctxOpts)).newPage();
  await page.goto(`${base}/?dev=1`);
  await page.getByRole("button", { name: "Settings" }).click();
  await page.locator('label:has-text("Chinese display") select').selectOption(lang);
  await page.getByRole("button", { name: "Open Preview Lab" }).click();
  await page.getByRole("button", { name: "Newest" }).click();
  const select = page.locator('.preview-controls label:has-text("Question") select');
  const out = {};
  for (const id of items) {
    await select.selectOption(id);
    await page.locator(".preview-canvas .blank-row").first().waitFor();
    out[id] = await page.locator(".preview-canvas .blank-list").evaluate((root, PROPS) =>
      [root, ...root.querySelectorAll("*")].map((el) => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
        return [el.className, ...PROPS.map((p) => cs.getPropertyValue(p)), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)].join("|"); }), PROPS);
  }
  await b.close(); return out;
};
let diffs = 0, n = 0;
for (const [name, opts] of [["phone", { ...devices["iPhone 13"], deviceScaleFactor: 1 }], ["desktop", { viewport: { width: 1440, height: 1000 } }]]) {
  for (const lang of ["off", "on-tap", "always"]) {
    const a = await snap("http://127.0.0.1:4196", opts, lang), c = await snap("http://127.0.0.1:4195", opts, lang);
    for (const id of items) { n++; const x = a[id].join("\n"), y = c[id].join("\n");
      // blank-unit spans legitimately differ only where U7 already removed them (same at both heads).
      if (x !== y) { diffs++; if (diffs < 4) console.log(name, lang, id, "\n", x.split("\n").filter((l, i) => l !== y.split("\n")[i]).slice(0, 3), "\n", y.split("\n").filter((l, i) => l !== x.split("\n")[i]).slice(0, 3)); } }
  }
}
console.log(`style/geometry parity: ${n - diffs}/${n} fill-in views identical (${items.length} items x 2 sizes x 3 modes)`);
