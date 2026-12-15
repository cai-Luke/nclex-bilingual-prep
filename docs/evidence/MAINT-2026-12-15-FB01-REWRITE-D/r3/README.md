# Lithium trough timing · #174 r3

Workasaurus (GPT Pro) returned r2 at `b16a680` with one wording blocker. The stem did not say which label governs the answer. The capsule prescribing information, §2.3, gives 12 h. Extended-release labeling gives 8–12 h, so a learner could enter 10 and score zero.

r3 applies the reviewer's minimal final-question wording in both languages. Nothing else changes: the 12 h key, the zero tolerance, the prompt, the rationale (including the clinical-flexibility explanation) and the strategy are all byte-identical to r2.

| | Final question |
|---|---|
| EN r2 | What interval, in hours, does the prescribing information recommend between the evening dose and the trough blood draw? |
| EN r3 | According to section 2.3 of the U.S. prescribing information for lithium carbonate capsules, how many hours after the evening dose is the target trough draw? |
| ZH r2 | 根据药品说明书，测定血锂谷浓度应在晚间服药后多少小时采血？ |
| ZH r3 | 根据美国碳酸锂胶囊说明书第 2.3 节，血锂谷浓度的目标采血时间为晚间服药后多少小时？ |

## Offline render (file:// `dist/index.html?dev=1`, Preview Lab → Newest)

- [Empty question](question-gen_psi_batch2_05.png): both new final-question strings render. The card does not show the answer in either language.
- [Submitted with 12](submitted-gen_psi_batch2_05.png): "Full marks this attempt". The EN and ZH rationale strings ("12 hours after the evening dose" and "晚间服药后 12 小时") are present.

## Checks

- All 13 banks validated.
- `audit` and `audit:text-hygiene` output is byte-identical to r2 `b16a680`.
- These passed: `census:check`, `test:schema-bank`, `test:grading` (which includes the r2 printed-answer guard for `12`, `twelve` and `十二`), `test:non-mcq-bias`, `test:highlight`, `test:bowtie`, `test:review-memory`, `test-visuals` and `build`.

## Fingerprint

| Version | Fingerprint | Maximum points |
|---|---|---|
| r2 `b16a680` | `fnv1a64-v1:74614a08cf9e1dce` | 1 |
| r3 | `fnv1a64-v1:c2c6a3ada02db5fb` | 1 |

## Out of scope

The shared numeric parse path (parseFloat) accepts junk such as `12 mg` and `12:30` as 12. It behaves the same on main, r1, r2 and r3, so it is tracked as a separate backlog item.
