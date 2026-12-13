# MAINT-2026-12-13-FB01-GAGENT r2 render check

Same procedure as `../README.md`, rebuilt from the r2 branch head. `false` after an old string means it is gone.

```
trad_ppt_16 | result: Correct answer | expected strings: [["is not a priority for monitoring furosemide therapy",true],["白细胞计数不是优先监测项目",true],["does not affect white",false],["不影响白细胞",false]]
gemini_d1_03_matrix_hypercalcemia | result: (not submitted; row check) | expected strings: [["After volume repletion, administer furosemide",true],["补足血容量后，如出现液体超负荷征象",true]]
```

`gemini_d1_03_matrix_hypercalcemia` post-Submit text checked in the bank: rationale, byChoice r2 and strategy in EN and ZH now say a loop diuretic follows volume repletion, mainly for fluid overload, and is not routine calcium-lowering therapy. Key unchanged (r2 Expected).
