# MAINT-2026-12-13-FB01-ASTRA-T1 render check

`dist/` built from this branch (on main `e81c2d0`), `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900, `render-check.mjs` (copied from MAINT-2026-12-13-FB01-GAGENT). MC and fill-in items were answered with their key and submitted. Matrix and bowtie items were checked before Submit for the changed stem or token. "Show full Chinese" was expanded. No page errors.

```
gemini_p3_07 | result: Full marks this attempt · Removed from Needs review | expected strings: [["术前最后2小时内应禁饮",true],["手术前2小时内饮用透明液体",false]]
sa_parkland_01 | result: Full marks this attempt · Removed from Needs review | expected strings: [["then divide it by 2 to get the volume for the first 8 hours",true],["再除以2",true]]
gemini_d9_07 | result: Correct answer | expected strings: [["8,000 ÷ 16 = 500 mL/hr",true],["second 16 hours",true],["后 16 小时的速率应为",true]]
gpt_fresh_2026_06_22_pharm_02 | result:  | expected strings: [["Clozapine-associated neutropenia",true],["severe",false],["重度",false]]
gpt_deepen_2026_06_22_bow_03 | result:  | expected strings: [["Clozapine-associated neutropenia",true],["severe",false],["严重中性",false]]
trad_pa_03 | result: Correct answer | expected strings: [["去大脑强直姿势是提示",true],["去皮层",false]]
ekg_b4_mc_04 | result: Correct answer | expected strings: [["无脉性室速是一种可除颤",true],["室房速",false]]
claude_a_fib_infant_acetaminophen_45 | result: Full marks this attempt · Removed from Needs review | expected strings: [["÷ drug amount in the labeled volume × that volume",true],["÷160毫克×5毫升",true]]
```

Checked in the bank (bowtie rationales and strategy show only after a full submit):
- Both clozapine items: "severe", 重度 and 严重中性 appear 0 times anywhere in the item. "moderate" appears once, in the main rationale (ANC 650 and 680/mm3 fall in the 500–999 band).
- `gpt_deepen_2026_06_23_bow_01` strategy: "A low pH with a high PaCO₂ (the two moving in opposite directions) points to a respiratory cause." The ZH was already correct and is unchanged.

## r2

`gemini_d1_05_matrix_hypermagnesemia` is split out of this PR and is byte-identical to main (`git diff origin/main` shows no change to the item). The other nine renders above are unchanged by r2.
