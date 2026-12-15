# MAINT-2026-12-15-FB01-REWRITE-C

The production build opened offline in a fresh headless Chrome context per item at `file:///…/dist/index.html?dev=1`. In Settings → Open Preview Lab → Newest → Live answer, each submission below displayed **Full marks this attempt**. Screenshots show the result after **Show full Chinese**. Stored IDs below refer to bank keys. Display letters can differ.

| Screenshot | Submitted key | English found | 简体中文 |
|---|---|---|---|
| [`gpt_balance2_2026_07_15_bt_cardiovascular_endocrine_medications_12`](gpt_balance2_2026_07_15_bt_cardiovascular_endocrine_medications_12.png) | c1 · a1, a2 · p1, p2 | Give dextrose concurrently | 同时输注葡萄糖 |
| [`gemini_backfill_hl_physadapt_12`](gemini_backfill_hl_physadapt_12.png) | s2, s3, s4, s5 | passive insulation | 被动保温 |
| [`gpt_canonical_matrix_meningitis_precautions_105`](gpt_canonical_matrix_meningitis_precautions_105.png) | r1–r4 → c1, c1, c2, c1 | 24 hours of effective antibiotic therapy | 有效抗菌治疗满 24 小时 |
| [`gpt_canonical_matrix_asthma_exacerbation_065`](gpt_canonical_matrix_asthma_exacerbation_065.png) | r1–r4 → c1, c2, c1, c2 | 60% of personal best | 个人最佳值的 60% |
| [`gemini_b2_09`](gemini_b2_09.png) | D | ANC 800 cells/µL | ANC 为 800 个/µL |

## Verification

Passed `validate-bank -- banks/*.json` (13/13), `audit` and `audit:text-hygiene` (both byte-identical to the pinned base, including existing warnings), `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `coverage-report`, `npx tsc -b --pretty false` and `build` including build identity.

The bowtie’s canonical rationale and all token explanations were checked against the submitted EN/ZH display. The stored clozapine key D resolves to 800 cells/µL and all four feedback references match the option IDs. GINA 2026 Figure 9 includes accessory muscle use among possible moderate findings. The approved r3 alternative avoids assigning severity from that sign alone. All keys and IDs are preserved.

The rendered stems, overall explanations, per-choice feedback and strategies matched the canonical EN/ZH strings after whitespace normalization. A separate comparison against `f5b9ee580728b200a01d7fcd975b9677ee5295f4` verified each patched record against the intended values and every other record and bank metadata field in the affected files against the base.

| Item | Original fingerprint | Patched fingerprint |
|---|---|---|
| `gemini_b2_09` | `fnv1a64-v1:d0f1ac27cef3711a` | `fnv1a64-v1:40f98aa69a28d1a4` |
| `gemini_backfill_hl_physadapt_12` | `fnv1a64-v1:78452f3fb6abac98` | `fnv1a64-v1:78452f3fb6abac98` |
| `gpt_canonical_matrix_asthma_exacerbation_065` | `fnv1a64-v1:f0b6dfbac7fa38a2` | `fnv1a64-v1:65378667fb351b3b` |
| `gpt_canonical_matrix_meningitis_precautions_105` | `fnv1a64-v1:2566fea3c215df20` | `fnv1a64-v1:1cd25dd4f37b2864` |
| `gpt_balance2_2026_07_15_bt_cardiovascular_endocrine_medications_12` | `fnv1a64-v1:02c14bf171c0a4f1` | `fnv1a64-v1:1800ad481460dfd5` |

Matching SHA-256 digests for the pinned baseline and this branch

- `npm run audit` — `e3a104438160d389ebcccce910ad973be8c2f0c31d444818daa1ac9306b70b8e`
- `npm run audit:text-hygiene` — `a6854f10b8a1cbf0dabad89fdcc2aac9550a4176cee9753615ba5c487802f4d3`
