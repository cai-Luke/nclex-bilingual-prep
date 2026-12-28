# One More Look · Picture questions, batch 2

**Draft · Pending independent review.** Codex wrote the questions and drawings from Claude’s proposed answers. Neon is the requested independent clinical reviewer. Luke decides whether the rendered questions may merge.

**Try them first** with the [answer-free guide](DOGFOOD.md). The question pages and video below show answers.

[Checks and limitations](checks.md) · [Airflow recording](pictures/airflow.webm) · [Scoring fixtures](../../../scripts/tests/picture-questions-2-swaps.ts) · [Ledger](../../../BANK-REVIEW-LEDGER.md#2026-12-28--one-more-look-picture-questions-batch-2)

## Nine questions

Each page pairs the picture with the response it supports, then gives the full bilingual item, spoken observations, scoring comparison, nearest bank item and source passages. Letters follow the app’s displayed order after promotion. The navigation numbers identify questions and do not set Study order.

| Question | Format | Picture | Swaps |
| --- | --- | --- | --- |
| [01 · Breakfast and a paper task](questions/01.md) | Multiple choice | `meal_tray` | 1 |
| [02 · Two hospital doorways](questions/02.md) | Matrix | `room_airflow` | 3 |
| [03 · Forearm measurement](questions/03.md) | Multiple choice | `skin_test` | 1 |
| [04 · Burn unit handoff](questions/04.md) | Matrix | `burn_map` | 1 |
| [05 · Monitor strip during labor](questions/05.md) | Matrix | `fetal_monitoring` | 1 |
| [06 · Walking on level ground](questions/06.md) | Multiple choice | `cane_steps` | 2 |
| [07 · A window on two days](questions/07.md) | Multiple choice | `window_view` | 1 |
| [08 · An hour of glucose monitoring](questions/08.md) | Dropdown cloze | `lab_trend` | 1 |
| [09 · A home visit](questions/09.md) | Select all | `crib` | 1 |

## How to read the comparisons

The nine standalone items comprise four multiple choice, three matrices, one dropdown cloze and one select-all. The six new scenes share `clinical_scene`. The map, monitor and glucose curve opt into the same viewer through existing kinds.

The twelve swaps test whether a different picture needs a different response with the prompt held fixed. Three controls change only the plate color, the redness or the sky. The controls keep the original answer. A wrong response can still earn partial credit. In particular, the burn total is correct in both images.

The scoring tests apply the proposed key for each state to an isolated fixture. Only the nine candidates are bundled. Independent review is needed to judge the clinical key for each picture.
