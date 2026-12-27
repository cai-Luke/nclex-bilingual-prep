// W10 A3: every subset of the selectable segments, scored with production scoreQuestion at base and head.
import { execSync } from "child_process";
import { readFileSync } from "fs";
import { scoreQuestion } from "../../../src/grading";
const id = "gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07";
const pick = (t: string) => JSON.parse(t).questions.find((q: any) => q.id === id);
const o = pick(execSync("git show 604054b:banks/gpt-canonical.json", { maxBuffer: 1 << 28 }).toString());
const n = pick(readFileSync("banks/gpt-canonical.json", "utf8"));
const sel = n.highlight.segments.filter((s: any) => s.selectable).map((s: any) => s.id);
const marker = (sid: string) => `H${sel.indexOf(sid) + 1}`;
console.log(`selectable ${sel.map((s: string) => `${s}=${marker(s)}`).join(" ")}; key ${o.highlight.correct.join(",")} -> ${n.highlight.correct.join(",")}`);
let full = 0;
for (let m = 0; m < 1 << sel.length; m++) {
  const s = sel.filter((_: string, i: number) => m & (1 << i));
  const a = scoreQuestion(o, { segments: s } as any), b = scoreQuestion(n, { segments: s } as any);
  if (b.earned === b.possible) full++;
  console.log(`${(s.map(marker).join("+") || "(none)").padEnd(16)} base ${a.earned}/${a.possible}  head ${b.earned}/${b.possible}`);
}
console.log(`${1 << sel.length} subsets; full credit at head: ${full}`);
