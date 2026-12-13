# MAINT-2026-12-13-FB01-S07-CONSTRUCT r2 render check (`cap_02`)

Same harness as r1, on a branch that has live main `bba4a04` merged in.

```
cap_02 (KEY=A) | result: Correct answer | expected strings: [["tracheal placement is not confirmed",true],["presumed until it is excluded",true],["无法确认导管位于气管内",true],["indicates esophageal placement",false],["most likely in the esophagus",false],["palpable pulse",true]]
cap_02 (KEY=D) | expected strings: [["whose tracheal placement is not confirmed",true],["Presume esophageal placement until it is excluded",true],["表明导管不在气管内",false]]
cap_02 (KEY=D, /tmp/neg.mjs status line) | Selected · Not correct | Not fully correct · Needs review
```

The stem is unchanged from r1. The epigastric and chest-rise findings stay out of it.
