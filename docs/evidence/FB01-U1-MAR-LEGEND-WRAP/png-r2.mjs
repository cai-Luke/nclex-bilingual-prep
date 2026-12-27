// usage: npx tsx png.mjs <parityIdSubstring> <out.png>  (run from a worktree)
import { readFileSync, readdirSync } from "node:fs";
import { renderMarSvg } from "./src/visuals/kinds/mar/index.ts";
const pw = await import("/opt/node22/lib/node_modules/playwright/index.mjs");
const { chromium } = pw.default ?? pw;
let spec;
const walk = (n, id) => { if (Array.isArray(n)) return n.forEach((x) => walk(x, id)); if (!n || typeof n !== "object") return; const here = n.id ?? id; if (n.kind === "mar" && here.includes(process.argv[2]) && !spec) spec = n; for (const v of Object.values(n)) walk(v, here); };
for (const f of readdirSync("banks").filter((f) => f.endsWith("-canonical.json"))) walk(JSON.parse(readFileSync(`banks/${f}`, "utf8")).questions);
const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: 2 });
await p.setContent(`<body style="margin:0;background:#fff">${renderMarSvg(spec)}</body>`);
await p.locator("body > svg").screenshot({ path: process.argv[3] }); await b.close();
