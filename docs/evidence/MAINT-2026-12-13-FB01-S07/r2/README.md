# MAINT-2026-12-13-FB01-S07 r2 render check

Same harness as r1, on a branch that has live main `bba4a04` merged in. The first run submits keyed option D. The second run submits A ("Slow the transfusion rate") and shows every option's feedback.

```
mc_transfusion_reaction_first_019 | result: Correct answer | expected strings: [["so no more of the implicated unit enters",true],["所涉血液单位",true],["incompatible blood",false],["removes the source of the reaction",false]]
mc_transfusion_reaction_first_019 (KEY=A) | expected strings: [["halts further exposure to the implicated unit",true]]
```

PE bowtie, checked in the bank because the bowtie feedback appears only after a full submit:
- "is explained by", "would have been visible" and 也会显示出来 are absent.
- "which can explain the troponin rise", "no specific evidence of tension pneumothorax" and 这可以解释肌钙蛋白升高 are present.
