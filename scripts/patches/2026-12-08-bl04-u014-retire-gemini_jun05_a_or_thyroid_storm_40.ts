/**
 * BL-04 (U014): retire gemini_jun05_a_or_thyroid_storm_40 from banks/gemini-canonical.json
 * (ordered_response, questions[38] on origin/main ab89009). Luke approved retirement on 2026-12-05;
 * no replacement is commissioned. Precedent: INT-03 retirements of gemini_p8_04 / gap_50_bcc_10 (e27ffc5).
 *
 * Why: the key ranks antithyroid drugs before cooling, and the guideline gives no such order; two
 * producers found no supportable fix.
 *
 * Precondition guard (mirrors the INT-03 retirement patches). removeQuestion selects by ID only, so
 * before runPatch this file reads the --in bank, requires EXACTLY ONE top-level record with the ID,
 * and requires sha256(JSON.stringify(q, null, 2)) to equal the payload hash read from origin/main
 * ab89009. Otherwise it exits non-zero without writing. The retired payload stays recoverable from
 * git history at ab89009:banks/gemini-canonical.json questions[38].
 */
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { runPatch, removeQuestion, type PatchOp } from "../patch-raw";

export const RETIRE_ID = "gemini_jun05_a_or_thyroid_storm_40";
export const EXPECTED_PAYLOAD_SHA256 = "004fd11fa157301dbd4f12dbf41075b7efc1bc7c6c6b7a4f9940cc566ef3ff3b";

export const ops: PatchOp[] = [
  removeQuestion({
    id: RETIRE_ID,
    reason: "BL-04 U014: retire (owner-approved 2026-12-05, no replacement). Key ranks antithyroid drugs before cooling; the guideline gives no such order and no supportable fix was found.",
  }),
];

export function precondition(inPath: string): { ok: boolean; matches: number; sha256: string | null; reason: string } {
  let bank: any;
  try { bank = JSON.parse(readFileSync(inPath, "utf8")); } catch (e) { return { ok: false, matches: 0, sha256: null, reason: `cannot read/parse --in: ${e}` }; }
  const questions: any[] = Array.isArray(bank) ? bank : bank?.questions;
  if (!Array.isArray(questions)) return { ok: false, matches: 0, sha256: null, reason: "no top-level questions array" };
  const hits = questions.filter((q) => q && typeof q === "object" && q.id === RETIRE_ID);
  if (hits.length !== 1) return { ok: false, matches: hits.length, sha256: null, reason: hits.length === 0 ? "target record missing" : `target record duplicated (${hits.length})` };
  const sha = createHash("sha256").update(JSON.stringify(hits[0], null, 2)).digest("hex");
  if (sha !== EXPECTED_PAYLOAD_SHA256) return { ok: false, matches: 1, sha256: sha, reason: "original-payload hash mismatch" };
  return { ok: true, matches: 1, sha256: sha, reason: "exact original payload present exactly once" };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const i = process.argv.indexOf("--in");
  const inPath = i >= 0 ? process.argv[i + 1] : undefined;
  if (!inPath) { console.error("PRECONDITION GUARD: --in is required"); process.exit(2); }
  const pc = precondition(inPath);
  console.log(`PRECONDITION GUARD ${pc.ok ? "PASS" : "REFUSE"}: ${pc.reason} (matches=${pc.matches}, sha256=${pc.sha256 ?? "n/a"})`);
  if (!pc.ok) process.exit(3);
  runPatch(ops);
}
