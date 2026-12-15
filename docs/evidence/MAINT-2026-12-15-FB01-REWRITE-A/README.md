# MAINT-2026-12-15-FB01-REWRITE-A

The production build opened offline in a fresh headless Chrome context per item at `file:///…/dist/index.html?dev=1`. In Settings → Open Preview Lab → Newest → Live answer, each submission below displayed **Full marks this attempt**. Screenshots show the result after **Show full Chinese**. Stored IDs below refer to bank keys. Display letters can differ.

| Screenshot | Submitted key | English found | 简体中文 |
|---|---|---|---|
| [`gemini_d1_05_matrix_hypermagnesemia`](gemini_d1_05_matrix_hypermagnesemia.png) | r1–r5 → c2, c2, c2, c1, c1 | A new loss of reflexes | 新出现的反射消失 |
| [`opus_bcc_rehab_2026_06_10_01`](opus_bcc_rehab_2026_06_10_01.png) | r1–r5 → c1, c1, c1, c1, c2 | Age can contribute to overall risk | 年龄可影响总体风险 |
| [`gemini_jun05_a_mc_digoxin_toxicity_26`](gemini_jun05_a_mc_digoxin_toxicity_26.png) | B | Hold the dose and contact the provider now | 暂缓本次给药，立即联系医生 |
| [`gpt_canonical_or_seizure_safety_032`](gpt_canonical_or_seizure_safety_032.png) | B → A → D → E | Start timing the seizure while cushioning the head | 开始计时，同时垫护头部 |
| [`gemini_b1_07`](gemini_b1_07.png) | r1–r4 → c4, c1, c2, c3 | delay the effect of oral P2Y12 inhibitors | 延迟口服 P2Y12 抑制剂起效 |

## Verification

Passed `validate-bank -- banks/*.json` (13/13), `audit` and `audit:text-hygiene` (both byte-identical to the pinned base, including existing warnings), `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `coverage-report`, `npx tsc -b --pretty false` and `build` including build identity.

The first build hit a macOS native module signing mismatch with the bundled Node executable. The installed Homebrew Node loaded Rollup and the build passed without dependency changes.

The rendered stems, overall explanations, per-choice feedback and strategies matched the canonical EN/ZH strings after whitespace normalization. A separate comparison against `f5b9ee580728b200a01d7fcd975b9677ee5295f4` verified each patched record against the intended values and every other record and bank metadata field in the affected files against the base.

| Item | Original fingerprint | Patched fingerprint |
|---|---|---|
| `gemini_jun05_a_mc_digoxin_toxicity_26` | `fnv1a64-v1:24bd43c12dfa1da3` | `fnv1a64-v1:687ebbb68b492f20` |
| `gemini_b1_07` | `fnv1a64-v1:11908b141d83d8b6` | `fnv1a64-v1:0fa069cc92c34c20` |
| `gemini_d1_05_matrix_hypermagnesemia` | `fnv1a64-v1:c8487174e9fac649` | `fnv1a64-v1:10eb1b4e86d55603` |
| `opus_bcc_rehab_2026_06_10_01` | `fnv1a64-v1:b4e0967ba049ea48` | `fnv1a64-v1:e665d78275df2c15` |
| `gpt_canonical_or_seizure_safety_032` | `fnv1a64-v1:07ec33cac03445bb` | `fnv1a64-v1:3f446b18c37eb24f` |

Matching SHA-256 digests for the pinned baseline and this branch

- `npm run audit` — `e3a104438160d389ebcccce910ad973be8c2f0c31d444818daa1ac9306b70b8e`
- `npm run audit:text-hygiene` — `a6854f10b8a1cbf0dabad89fdcc2aac9550a4176cee9753615ba5c487802f4d3`
