# MAINT-2026-12-27-FB01-PVC-STRIP

Held item **s26 Q40 ekg_b4_mc_02** (Luke 2026-12-27, disposition #9): "draw a new strip … and make any other amendments. Harder question is fine as long as it's fair." Fix the U6 renderer timing (2–3 clearly early PVCs), remove the PVC name from the stem and caption so the strip must be read, keep the potassium key; the fix also corrects opus26_case_refeeding_syndrome_01. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude. Needs a non-Claude review (renderer, visual certification and the new item wording) and Luke's merge clearance.

## Commits (renderer and content split, as the parity tool requires)
1. `rhythm_strip` renderer: PVC timing fix plus optional `ectopicCount` (admitted in `src/allowedKeys.ts` by a follow-up commit) (pvc only, integer 1–3, default 1), validation codes, selfCheck timing gates, fixtures, unit tests, schema doc.
2. Parity rebaseline, **renderer cause**: exactly the 3 pvc strips changed (ekg_b4_mc_01, ekg_b4_mc_02, refeeding q3); 189 unchanged. `contact-sheet-renderer.png` (before/after pairs).
3. Bank patch: ekg_b4_mc_02 (visual ectopicCount 2 + neutral caption, stem, rationale.correct, strategy); refeeding q3 visual ectopicCount 2 (spec only, no text).
4. Parity rebaseline, **content cause**: exactly those 2 strips; 190 unchanged. `contact-sheet-content.png`.

## Renderer defect fixed
- Old: one ectopic beat at the strip midpoint, with nearby sinus beats deleted. Depending on rate it fell on or after the expected sinus time (refeeding at 64 bpm: R-R before it 1.31 s against a sinus R-R of 0.94 s, so it was *late*), with no true compensatory pause.
- Old: sinus beats in pvc strips took the PVC QRS default (0.16 s), so the "normal" beats were wide too (ekg_b4_mc_01, ekg_b4_mc_02). The refeeding spec's `qrsSec: 0.08` made its PVC narrow.
- New: each PVC replaces one sinus slot, fires at 60% of the sinus R-R after the preceding sinus beat, has a fixed wide QRS (0.16 s) with a discordant T, and the next sinus beat stays on schedule (full compensatory pause). Sinus beats keep `qrsSec ?? 0.08`. PVCs are isolated and spread across the strip.
- selfCheck now fails a pvc strip that can't show the requested count, or whose PVC isn't premature or lacks the pause.

## For the reviewer
- **New wording (Claude):** ekg_b4_mc_02 stem, rationale.correct, testTakingStrategy, caption ("Lead II telemetry strip"). The stem no longer names PVCs or "6 per minute"; the learner must read two early, wide complexes to reach potassium. Options, key D and per-option feedback unchanged.
- ekg_b4_mc_01 (identify-the-rhythm item) keeps one PVC (default); its strip is redrawn by the renderer fix only. Its caption "Sinus rhythm with ectopic beat" is unchanged (not in Luke's scope; possible cue, flagged only).
- Refeeding q3 (Claude-produced case): spec-only change so the strip shows "new PVCs" (plural), as its stem/rationale state. No text change.
- **Schema note:** `ectopicCount` is a new optional field on an existing kind, documented in NCLEX-Question-Schema.md, with no schema-version floor (like the other optional rhythm fields). Please confirm that's acceptable.
- Visual certification: the parity receipts mark `certificationRequired`; both contact sheets are in this folder.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: 2 records, 10 leaves; no key, answer-ID or type change; ID order unchanged.
- `history-check.txt`: all PASS (16).
- `npm run test-visuals` passes after the rebaselines. Local full gate GATE_RC=0.
- Pre-existing, not from this PR: `npm run test:rhythm-strip-audit` already fails at base 604054b (expects 44 rows, finds 40, after earlier strip removals). It isn't in the gate; left alone.
