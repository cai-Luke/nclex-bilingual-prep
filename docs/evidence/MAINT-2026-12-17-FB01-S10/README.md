# MAINT-2026-12-17-FB01-S10

Two FB01 standalone-10 findings, repaired with the exact EN/ZH wording from Workasaurus's independent adjudication (2026-12-17 03:20 UTC, against main 3e7b1e8). Base `3e7b1e8e911fdc6d4e2c9112cf49bc6703ecf394`, branched from main `ce1b8e8` (bank files identical to 3e7b1e8).

| Item | Change | Key |
|---|---|---|
| `gap_50_mc_11` (gemini) | Stem gains the ESI A/B boundary ("At triage, the client is alert and does not require an immediate lifesaving intervention" / "分诊时患者神志清醒，无需立即实施挽救生命的干预。"); repeated "level" removed; rationale replaced with the reviewer's wording | **1 → 2**: acceptable `["2","level 2","two"]`, numeric 2, tolerance 0; no "1" accepted |
| `claude_a_sata_mmr_vaccine_48` (claude) | Feedback for stored option **F** (finder's display letter was A) replaced with the reviewer's wording | unchanged (A B C D) |

Not changed: the MMR route qualification (SC vs IM by product) the reviewer flagged as a separate, pre-existing issue; strategy text on both items (the ESI strategy already separates level 1 from level 2).

## Verification
- `controls.txt`: real grader (`scoreStandaloneQuestion`): "2", "level 2", "two", "2.0" earn 1/1; "1", "level 1", "one", "3", "" earn 0/1. Only the two named records changed in each bank (871 and 98 records, same counts). Saved-attempt fingerprint: `gap_50_mc_11` changes (expected, stem and key); `claude_a_sata_mmr_vaccine_48` unchanged (feedback is excluded).
- Preview Lab, built `dist/` over `file://` (`render-check.mjs`):
  - `render-gap_50_mc_11.png`: answer 2 shows full marks; new stem and rationale in EN and ZH; "level of level" absent.
  - `render-wrong1-gap_50_mc_11.png`: answer 1 does not get full marks.
  - `render-claude_a_sata_mmr_vaccine_48.png`: keyed A–D submitted; new F feedback in EN and ZH; the old "precaution" sentence is absent.
- Passed: `validate-bank -- banks/*.json`, `census:check`, `test:schema-bank`, `test:grading`, `test:review-memory`, `test:non-mcq-bias`, `npx tsc -b --pretty false`, `build`. `audit` output is byte-identical to the base.
- Both patches ran with `--strict-parity` (every op is paired EN/ZH or language-neutral).
