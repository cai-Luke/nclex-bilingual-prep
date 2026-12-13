# MAINT-2026-12-13-FB01-GAGENT-CONSTRUCT render check

`dist/` built from this branch (on main `1636c98`), `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900, `render-check.mjs` as in MAINT-2026-12-12-FB01-MAINT. The two highlight items and the two MC items were answered with their key and submitted; the bow-tie was checked before Submit for its condition tokens. "Show full Chinese" was expanded. No page errors. In each line, an old string reads `false` (absent).

```
gpt_hl_sic_airborne_tb_08 | result: Correct selection | expected strings: [["护士戴上外科口罩后进入病房。",true],["instead of a fit-tested",false]]
cap_gpt_2026_07_02_t03_001 | result: Correct answer | expected strings: [["IV fentanyl and midazolam",true],["芬太尼和咪达唑仑",true],["Opioid hypoventilation and pulmonary embolism do not produce this shape",true],["hives, flushing, wheezing, and hypotension",true],["scattered hives",false]]
gpt_balance6a_2026_07_16_hl_disaster_emergency_preparedness_16 | result: Correct selection | expected strings: [["Highlight the actions consistent with the plan.",true],["do not assume every possible use",false],["不要假设",false]]
gpt_balance3_2026_07_16_bt_dosage_calculations_09 | result: (not submitted; token check) | expected strings: [["Ordered dose is above the protocol range",true],["87.2 mg/m²)",false]]
ekg_b1_mc_10 | result: Correct answer | expected strings: [["Cardiac monitor strip after albuterol",true],["Sinus tachycardia on cardiac monitor",false]]
```

The ZH caption of `ekg_b1_mc_10` (使用沙丁胺醇后的心电监护节律条) is not part of the page text, so it was checked in the bank, along with the ZH bow-tie token (医嘱剂量高于方案范围, no 87.2) and the capnogram `meta.visual_justification`.
