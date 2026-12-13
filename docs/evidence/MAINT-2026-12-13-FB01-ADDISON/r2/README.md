# MAINT-2026-12-13-FB01-ADDISON r2 render check

Same procedure as `../README.md`, rebuilt from the r2 head (main `99ca67a` merged in). `false` after an old string means it is gone.

```
gemini_b1_02 | result: Correct answer | expected strings: [["Follow the clinician's plan for replacing salt losses",true],["按医护团队制定的方案补充盐分",true],["rather than a blanket rule",true],["add back the missing hormones",true],["个体化方案",true],["extra salt in heat",false],["炎热时增加盐分",false],["excessive heat or humidity",false]]
```

Negative (A, B and F): "Not fully correct · 1 of 5 points". Overall rationale sentence on salt checked in the bank (EN/ZH).
