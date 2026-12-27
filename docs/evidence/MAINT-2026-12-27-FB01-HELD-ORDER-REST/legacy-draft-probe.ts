// r2: legacy (pre-fingerprint) ordered drafts against the converted records, using production answerFitsQuestion.
// A draft that fits is hydrated without recovery; one that does not fit goes to recovery.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { answerFitsQuestion } from "../../../src/completedMemory";
const base = process.argv[2] ?? "604054b";
const head = process.argv[3] ?? null; // null = working tree
const ids = ["gpt_gap_2026_06_10_or_pressure_injury_prevention_04","gpt_gap_jun12_or_transfusion_reaction_01","gpt_canonical_or_suspected_stroke_072","gen_bcc_batch1_9","gpt_deepen_2026_06_22_sic_05"];
const load = (ref: string | null, bank: string) => { const t = ref ? execSync(`git show ${ref}:banks/${bank}-canonical.json`, { maxBuffer: 1 << 30 }).toString() : readFileSync(`banks/${bank}-canonical.json`, "utf8"); const j = JSON.parse(t); return (Array.isArray(j) ? j : j.questions) as any[]; };
const perms = (a: string[]): string[][] => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p]));
for (const id of ids) {
  const bank = id.startsWith("gen_") ? "gemini" : "gpt";
  const o = load(base, bank).find((q) => q.id === id), n = load(head, bank).find((q) => q.id === id);
  const ps = perms(o.options.map((x: any) => x.id));
  const fit = ps.filter((p) => answerFitsQuestion(n, { optionIds: p } as any)).length;
  console.log(`${id}: old ${o.itemType} ids ${o.options.map((x: any) => x.id).join("")} -> new ${n.itemType} ids ${n.options.map((x: any) => x.id).join("")}; legacy full orders ${ps.length}, hydrate without recovery ${fit}, recovery ${ps.length - fit}`);
}
