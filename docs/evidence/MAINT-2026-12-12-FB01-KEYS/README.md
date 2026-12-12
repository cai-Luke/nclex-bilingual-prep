# MAINT-2026-12-12-FB01-KEYS render check

`dist/` built from this branch (on main `567eea6`), opened at `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900. The keyed answer was selected and submitted, and every 需要中文 toggle was expanded. No page errors.

```
gemini_d8_04 | result: Correct answer | expected strings: [["pH 7.43, PaCO2 65 mmHg, HCO3 42",true],["pH 7.43, PaCO2 65 mmHg, HCO3 42 mEq/L。",true],["roughly 32 to 34",true],["约为 32 至 34",true]]
gemini_hl_sic_precautions_06 | result: Correct selection | expected strings: [["managing a Clostridioides difficile outbreak",true],["该病区正在处理艰难梭菌暴发",true],["Outside an outbreak, CDC prefers",true],["在非暴发情况下",true]]
gemini_moc_ngn_2026_06_22_q3 | result: Full marks (2 of 2) | expected strings: [["distinctive tattoo",true],["特征明显的文身",true],["is not de-identified",true],["并未去标识化",true]]
```

Screenshots: `pr2-<id>.png` in this folder.
