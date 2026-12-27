# MAINT-2026-12-27-FB01-CUE-STEMS

Held item **#16, cue rule** (Luke 2026-12-27: a stem may give numbers the learner can't know, not the tested actions or their order), docket v4 **T8** (s30 lane K, Astra's stems), plus W10 docket **A6** lung screening (Luke's 2026-12-19 ruling). Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude. Keys unchanged. Needs a non-Claude exact-head review; Luke clears any merge.

| Record | Change | Wording |
|---|---|---|
| gemini_jun05_b_fib_fluid_03 (s30 Q26) | stem drops "(express as a positive number)" sign cue | Astra lane K exact |
| gap_50_ppt_02 (s30 Q31) | stem no longer narrates the retrieve → prepare → bedside chronology; states the unit's three-check process | Astra lane K exact |
| gpt_format11a_acute_primary_angle_closure (s30 Q38) | stem keeps an order basis ("An emergency medication order is in place") without handing out the keyed actions | Astra lane K exact |
| gpt_gap_2026_06_10_b_fib_lung_screening_07 (s05 Q35) | stem and rationale name USPSTF 2021; rationale notes ACS 2023 has no quit-years limit; b3 feedback scoped to USPSTF | **new (Claude)** |

## For the reviewer
- s30 Q26: the answer is still 650 (acceptable "650", "650 mL"). Without "express as a positive number", a learner might type "+650"; please say whether the acceptable list should add it.
- Lung screening: confirm the ACS 2023 statement and the ZH wording.
- The rest of the #16 family (docket S8, queue A5/A6-s29/B1, s24 cue items) is in a separate review packet, item by item, as Luke asked.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: 4 records; no key, answer-ID or type change.
- `history-check.txt`: all PASS.
- Local full gate GATE_RC=0.
