# MAINT-2026-12-27-FB01-SMALL-REWRITES

Small rewrites that already have reviewer wording, from Luke's #20 housekeeping bundle (2026-12-27; owner docket v4 items 11 and 14). All text is **Astra Pro's exact wording** from `ASTRA-PRO-S26-INDEPENDENT-ADJUDICATION-2026-12-25.md`; Claude only transcribed it. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Keys, IDs, acceptable lists and scoring unchanged.

| Item | Record | Change (Astra section) |
|---|---|---|
| s26 Q31 (docket 11) | gen_bcc_batch2_5 | stem instruction (M10); rows r2 and r4 qualified (R8.4); strategy no longer says "new = cold, old = heat" (R8.4). Keys c2,c1,c2,c1. |
| s26 Q53 (docket 14) | gpt_gap_2026_06_10_fib_smart_goal_09 | stem asks for the five-letter acronym; blank prompt "Goal-setting acronym" (C7). Acceptable list unchanged. |

## For the reviewer
- Q31 rationale.correct ("heat therapy is used for chronic pain and muscle spasms") was not in Astra's list and is unchanged; check it still reads correctly next to the qualified rows.
- Q31 M10 says "for the stated treatment goal" while the rows state conditions, not goals; this is Astra's wording as approved.

## Evidence
- `field-delta-check.txt` / `field-delta.json`; `history-check.txt` all PASS; local full gate GATE_RC=0.
