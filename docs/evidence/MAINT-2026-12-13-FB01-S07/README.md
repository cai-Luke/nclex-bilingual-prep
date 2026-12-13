# MAINT-2026-12-13-FB01-S07 render check

`dist/` built from this branch (on main `e81c2d0`), `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900, using `render-check.mjs` (copied from MAINT-2026-12-13-FB01-GAGENT). MC items were answered with their key and submitted. Matrix and bowtie items were checked before Submit for the changed row or topic label. "Show full Chinese" was expanded. No page errors.

```
mc_transfusion_reaction_first_019 | result: Correct answer | expected strings: [["disconnect the blood tubing and keep the IV access open with normal saline through new tubing",true],["断开输血管路",true],["notifies the provider and blood bank",true]]
vit_gpt_2026_07_02_t02_006 | result:  | expected strings: [["趋势显示发生了输血反应",true],["Transfusion & Blood Products",true]]
vit_05 | result: Correct answer | expected strings: [["Endocrine & Neurological Disorders",true],["Physiological Adaptation",true]]
trad_pa_09 | result: Correct answer | expected strings: [["简单气胸和张力性气胸",true],["Respiratory & Infectious Disorders",true]]
gemini_d8_06 | result: Correct answer | expected strings: [["Respiratory & Infectious Disorders",true],["Physiological Adaptation",true]]
opus_bcc_rehab_2026_06_10_01 | result:  | expected strings: [["Mobility & Immobility",true]]
gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie | result:  | expected strings: [["Respiratory & Infectious Disorders",true]]
```

Checked in the bank instead of the browser (strategy and bowtie rationales show only after a full submit):

- `opus_bcc_rehab_2026_06_10_01` strategy: "map each finding to the subscale it affects" and "advanced age, are not Braden subscales but still increase risk" present; "map each client finding to a subscale" absent. ZH matches.
- `gpt_case_pe_2026_06_16_case_pulmonary_embolism_01_bowtie`: "ECG", "chest x-ray", "Chest x-ray" and "clear bilaterally" absent from the rationale; "clinical signs of RV strain (JVD)" present; ZH 心电图 and 胸片 absent from the rationale.
