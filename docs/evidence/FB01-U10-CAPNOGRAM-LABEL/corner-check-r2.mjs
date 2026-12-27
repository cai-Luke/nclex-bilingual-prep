// Browser check: capnogram band labels vs the display frame's rounded inner corners at 576 px.
// Usage (from a worktree): npx tsx corner-check.mjs  -> renders with this worktree's renderer.
import { readFileSync, readdirSync } from "node:fs";
import { renderCapnographySvg } from "./src/visuals/kinds/capnography/index.ts";
const pw = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const { chromium } = pw.default ?? pw;
const specs = [];
const walk = (n, id) => { if (Array.isArray(n)) return n.forEach((x) => walk(x, id)); if (!n || typeof n !== "object") return;
  const here = n.id ?? id; if (n.kind === "capnography") specs.push([here, n]); for (const v of Object.values(n)) walk(v, here); };
for (const f of readdirSync("banks").filter((f) => f.endsWith("-canonical.json"))) walk(JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions);
for (const d of [40, 45, 60]) specs.push([`synthetic_${d}s`, { kind: "capnography", pattern: "rosc", etco2: 45, respiratoryRate: 10, durationSec: d, rosc: { stepAtSec: d / 2, lowEtco2: 15, highEtco2: 45 } }]);
const css = readFileSync("src/styles.css", "utf8");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 700, height: 400 } });
let bad = 0;
for (const [id, spec] of specs) {
  // Same frame as the app's visual container: 8px radius, 1px border, SVG min-width 576.
  await page.setContent(`<div id="f" style="width:578px;border:1px solid #ccc;border-radius:8px;overflow:auto;box-sizing:border-box">${renderCapnographySvg(spec).replace("<svg ", '<svg style="display:block;width:576px;height:auto" ')}</div>`);
  const r = await page.evaluate(() => {
    const f = document.getElementById("f").getBoundingClientRect();
    const inner = { l: f.left + 1, t: f.top + 1, r: f.right - 1, rad: 7 };
    const clipped = (box) => {
      // Fraction of the box's corner points outside the rounded inner edge.
      const pts = [[box.left, box.top], [box.right, box.top]];
      return pts.some(([x, y]) => {
        for (const cx of [inner.l + inner.rad, inner.r - inner.rad]) {
          const cy = inner.t + inner.rad;
          const inCornerZone = (x < inner.l + inner.rad && cx === inner.l + inner.rad) || (x > inner.r - inner.rad && cx === inner.r - inner.rad);
          if (inCornerZone && y < cy && Math.hypot(x - cx, y - cy) > inner.rad) return true;
        }
        return x < inner.l || x > inner.r;
      });
    };
    const texts = [...document.querySelectorAll("text")];
    const unit = texts.find((t) => t.textContent === "mmHg").getBoundingClientRect();
    const value = document.querySelector('[data-role="etco2-label"]').getBoundingClientRect();
    return { unit: clipped(unit), value: clipped(value), gap: value.left - unit.right };
  });
  if (r.unit || r.value || r.gap <= 0) { bad += 1; console.log("CLIPPED", id, JSON.stringify(r)); }
}
console.log(`capnogram band labels at 576 px: ${specs.length - bad}/${specs.length} clear of the rounded frame corners`);
await browser.close();
