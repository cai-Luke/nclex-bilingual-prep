# r2 render and grading check

Fresh build of this branch, `file://…/dist/index.html?dev=1`, Preview Lab → Live answer. Every item was submitted with the keyed answer (positive) and with one deliberate error (negative); [run.sh](run.sh) has the exact inputs. The browser cannot submit two items: the ordered-response Submit stays disabled until the order is changed, and the case Submit needs all five parts. Those two were checked with the app's own grading function ([grading-check.ts](grading-check.ts)), which also runs the drain blank over accepted and rejected values.

## Browser (positive, then negative)
```
gpt_deepen_2026_06_23_bow_02 | result: Full marks this attempt · Removed from Needs review ; 5 of 5 points | expected strings: []
gpt_deepen_2026_06_23_bow_02 | result: Not fully correct · Needs review ; 4 of 5 points | expected strings: []
ekg_b4_mc_01 | result: Full marks this attempt · Removed from Needs review | expected strings: [["may be hidden in the preceding T wave",true],["它可能隐藏在前一个 T 波中",true]]
ekg_b4_mc_01 | result: Not fully correct · Needs review | expected strings: []
vit_gpt_2026_07_02_t02_004 | result: Full marks this attempt · Removed from Needs review | expected strings: [["problems persist or recur",true],["持续存在或再次出现",true]]
vit_gpt_2026_07_02_t02_004 | result: Not fully correct · Needs review | expected strings: []
gemini_p7_09 | result: Full marks this attempt · Removed from Needs review ; 6 of 6 points | expected strings: [["step into it with the weaker leg first",true],["先迈患侧腿走进框架内",true],["steps into",true]]
gemini_p7_09 | result: Not fully correct · Needs review ; 5 of 6 points | expected strings: []
gpt_deepen_2026_06_23_bcc_02 | result: Full marks this attempt · Removed from Needs review ; 3 of 3 points | expected strings: []
gpt_deepen_2026_06_23_bcc_02 | result: Not fully correct · Needs review ; 1 of 3 points | expected strings: []
gpt_gap_jun12_fib_drain_monitoring_01 | result: Full marks this attempt · Removed from Needs review ; 2 of 2 points | expected strings: [["unit's postoperative protocol for stable clients",true],["病区针对病情稳定患者的术后流程",true],["allowed by the unit protocol",true]]
gpt_gap_jun12_fib_drain_monitoring_01 | result: Not fully correct · Needs review ; 1 of 2 points | expected strings: []
gpt_gap_jun12_fib_drain_monitoring_01 | result: Full marks this attempt · Removed from Needs review ; 2 of 2 points | expected strings: []
gen_psi_batch2_06 | result: Full marks this attempt · Removed from Needs review ; 3 of 3 points | expected strings: []
gen_psi_batch2_06 | result: Not fully correct · Needs review ; 1 of 3 points | expected strings: []
[2m  - waiting for locator('.preview-canvas').getByRole('button', { name: /Submit/ })[22m
[2m    - locator resolved to <button disabled type="button" class="primary-action submit-button">…</button>[22m
[2m  - attempting click action[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is not enabled[22m
[2m    - retrying click action[22m
[2m    - waiting 20ms[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is not enabled[22m
[2m    - retrying click action[22m
[2m      - waiting 100ms[22m
[2m    58 × waiting for element to be visible, enabled and stable[22m
[2m       - element is not enabled[22m
[2m     - retrying click action[22m
[2m       - waiting 500ms[22m
trad_batchD_08 | result: Full marks this attempt · Removed from Needs review ; 3 of 3 points | expected strings: []
trad_batchD_08 | result: Not fully correct · Needs review ; 1 of 3 points | expected strings: []
trad_batchC_09 | result: Full marks this attempt · Removed from Needs review | expected strings: [["made with pasteurized milk",true],["用经过巴氏杀菌的牛奶制成的硬质奶酪",true]]
trad_batchC_09 | result: Not fully correct · Needs review | expected strings: []
gpt_format15_palliative_malignant_bowel_obstruction_bowtie | result: Full marks this attempt · Removed from Needs review ; 5 of 5 points | expected strings: []
gpt_format15_palliative_malignant_bowel_obstruction_bowtie | result: Not fully correct · Needs review ; 4 of 5 points | expected strings: []
[2m  - waiting for locator('.preview-canvas').getByRole('button', { name: /Submit/ })[22m
[2m    - locator resolved to <button disabled type="button" title="Complete all 5 parts before submitting" class="primary-action submit-button case-submit-button">…</button>[22m
[2m  - attempting click action[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is not enabled[22m
[2m    - retrying click action[22m
[2m    - waiting 20ms[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is not enabled[22m
[2m    - retrying click action[22m
[2m      - waiting 100ms[22m
[2m    58 × waiting for element to be visible, enabled and stable[22m
[2m       - element is not enabled[22m
[2m     - retrying click action[22m
[2m       - waiting 500ms[22m
[2m  - waiting for locator('.preview-canvas').getByRole('button', { name: /Submit/ })[22m
[2m    - locator resolved to <button disabled type="button" title="Complete all 5 parts before submitting" class="primary-action submit-button case-submit-button">…</button>[22m
[2m  - attempting click action[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is not enabled[22m
[2m    - retrying click action[22m
[2m    - waiting 20ms[22m
[2m    2 × waiting for element to be visible, enabled and stable[22m
[2m      - element is not enabled[22m
[2m    - retrying click action[22m
[2m      - waiting 100ms[22m
[2m    58 × waiting for element to be visible, enabled and stable[22m
[2m       - element is not enabled[22m
[2m     - retrying click action[22m
[2m       - waiting 500ms[22m
```

## Grading function
```
fall_059 key order A,B,C,D: {"earned":1,"possible":1}
fall_059 report-before-chart A,B,D,C: {"earned":0,"possible":1}
cs_copd_01_q2 key: {"earned":3,"possible":3}
cs_copd_01_q2 r3->c1: {"earned":2,"possible":3}
drain b1 "4" {"earned":2,"possible":2}
drain b1 "4 hours" {"earned":2,"possible":2}
drain b1 "q4h" {"earned":2,"possible":2}
drain b1 "every 4 hours" {"earned":2,"possible":2}
drain b1 "1" {"earned":1,"possible":2}
drain b1 "2" {"earned":1,"possible":2}
drain b1 "3" {"earned":1,"possible":2}
drain b1 "3.5" {"earned":1,"possible":2}
drain b1 "5" {"earned":1,"possible":2}
drain b1 "q2h" {"earned":1,"possible":2}
```
