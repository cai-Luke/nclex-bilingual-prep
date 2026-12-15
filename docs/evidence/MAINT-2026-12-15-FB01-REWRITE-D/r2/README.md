# Lithium trough timing · #174 r2

The nurse needs to verify the collection time before interpreting the report. The single blank tests that decision. Both concentrations from the earlier key remain visible as laboratory context and earn no credit.

## Offline render

In a fresh offline Chrome context, open `dist/index.html?dev=1` over `file://`, then Settings → Open Preview Lab → Newest → `gen_psi_batch2_05` → Live answer. Reveal both Chinese lines before submitting. Enter `12`, submit and select **Show full Chinese**.

| View | English observed | 简体中文 |
|---|---|---|
| [Empty question](gen_psi_batch2_05-question.png) | Time from evening dose to blood draw | 晚间服药至采血的间隔 |
| [Full marks and explanation](gen_psi_batch2_05-submitted.png) | 12 hours after the evening dose, just before the morning dose | 晚间服药后 12 小时，即次晨服药前 |

Neither the English-only nor the bilingual card revealed the answer before submission. The stem, prompt, rationale and strategy matched all eight bank strings after whitespace normalization. The [grading test](../../../../scripts/tests/grading.ts) checks both languages for `12`, `twelve` and `十二`. It also verifies that the item has no exhibit and that the text and numeric keys for `b1` agree. It caught the printed time on r1.

## All 11 inputs on the real item

| Inputs | Grader | Offline Preview Lab |
|---|---|---|
| `12`, `12.0`, `12.00` with surrounding spaces | 1/1 | Full marks this attempt |
| `11`, `13`, `11.99`, `12.01` | 0/1 | Not fully correct |
| `0.6`, `1.2` | 0/1 | Not fully correct |
| Empty string, three spaces | 0/1, incomplete | Submit disabled |

The [lithium carbonate label, §2.3](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c320bff-b4d5-42f2-b2b5-238564fe9589) specifies the pre-dose target and warns that toxicity can occur within the therapeutic range. [ISBD/IGSLI Table 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC6688930/) describes a practical sampling window and individual maintenance targets. The question asks for the label’s target, so `b1` has zero tolerance. The stated reference interval comes from [Michigan Medicine MLabs](https://mlabs.umich.edu/tests/lithium).

## Scope and history

The [r2 patch](../../../../scripts/patches/2026-12-15-fb01-rewrite-d-r2-gemini.ts) changes the stem, rationale, strategy and three fields of `b1`, and removes `b2`. A separate comparison confirmed that all other r1 fields, all 870 other Gemini records and bank metadata stayed unchanged. No other bank differs from the pinned base.

| Version | Fingerprint | Maximum points |
|---|---|---|
| Main `f5b9ee5` | `fnv1a64-v1:174a22d79695a9f8` | 2 |
| r1 `6c1340d` | `fnv1a64-v1:85fca05634f81f0b` | 2 |
| r2 | `fnv1a64-v1:74614a08cf9e1dce` | 1 |

Using [completed-set helpers](../../../../src/completedMemory.ts), both earlier keyed attempts retained 2/2 and returned `changed` against r2. Drafts containing `b2` failed the ID check. The new key fit and earned 1/1.

All 13 banks validated. `audit` and `audit:text-hygiene` matched a clean copy of `f5b9ee5` byte for byte, including the existing bias and text warnings and the no-draft integrity notice. `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `test:review-memory`, `test-visuals`, `coverage-report`, `npx tsc -b --pretty false` and `build` passed. The build validated its identity and reported the usual chunk-size warning.
