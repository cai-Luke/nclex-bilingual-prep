# MAINT-2026-12-12-FB01-CONSTRUCT render check

`dist/` built from this branch (on main `567eea6`), `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900. MC items, the fill-in-blank and the trend item were answered with the key and submitted. Other formats were checked before Submit for the changed stem or row text in EN and ZH. No page errors. `cs_copd_01` was checked at Part 2. The ekg_b4_mc_01 strip renders a sinus rhythm with one wide, early, inverted complex; the stem no longer describes it.

```
gpt_deepen_2026_06_23_bow_02 | result: (not submitted; stem check) | expected strings: [["Complete the bowtie",true],["请完成蝴蝶结图",true]]
ekg_b4_mc_01 | result: Correct answer | expected strings: [["sees the rhythm shown",true],["看到如图所示的心律",true],["conducted with aberrancy",true]]
gemini_p7_09 | result: (not submitted; stem check) | expected strings: [["select every mobility aid it applies to",true],["一条指令可能适用于不止一种助行器",true]]
gen_psi_batch2_06 | result: (not submitted; stem check) | expected strings: [["yells at the family dog",true],["冲着家里的狗大吼大叫",true],["changes the subject whenever asked",true],["就转移话题",true]]
trad_batchD_08 | result: (not submitted; stem check) | expected strings: [["early (compensatory) stage of hypovolemic shock",true],["低血容量性休克早期（代偿期）",true]]
gpt_deepen_2026_06_23_bcc_02 | result: (not submitted; stem check) | expected strings: [["not connected to suction while a feeding is infusing",true],["不得将肠内营养管连接负压吸引",true]]
gpt_canonical_or_incident_report_fall_059 | result: (not submitted; stem check) | expected strings: [["health record entry before filing the incident report",true],["先完成病历记录，再提交事件报告",true]]
gpt_format15_palliative_malignant_bowel_obstruction_bowtie | result: (not submitted; stem check) | expected strings: [["last days of life (NG31)",true],["成人照护的指南（NG31）",true]]
cs_copd_01 | result: (not submitted; stem check) | expected strings: [["consistent with respiratory acidosis or metabolic compensation",true],["是与呼吸性酸中毒还是代谢补偿一致",true]]
vit_gpt_2026_07_02_t02_004 | result: Correct answer | expected strings: [["second dose of IM epinephrine is needed now",true],["首要措施是快速静脉补液",true],["SBP rises from 82 to 110",true]]
trad_batchC_09 | result: Correct answer | expected strings: [["Deli turkey reheated until steaming hot",true],["重新加热至热气腾腾的熟食火鸡肉",true],["165 °F (74 °C)",true]]
gpt_gap_jun12_fib_drain_monitoring_01 | result: Full marks this attempt · Removed from Needs review | expected strings: [["Longest acceptable interval",true],["可接受的最长间隔",true],["any interval of 4 hours or less",true]]
```

The first pass missed some ZH option and prompt strings because the per-option 需要中文 toggles had not been expanded; the second pass clicked "Show full Chinese" and confirmed them (lines above). Screenshots: `pr3-<id>.png`.
