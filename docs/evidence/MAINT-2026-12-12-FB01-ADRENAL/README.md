# MAINT-2026-12-12-FB01-ADRENAL render check

Built `dist/` from this branch (bank change on top of main `567eea6`), opened `file://…/dist/index.html?dev=1`, Preview Lab → Newest → `gemini_b1_05` → Live answer, 1280×900. Selected "Administer IV hydrocortisone 100 mg." (stored id A, displayed C after shuffle), submitted, expanded every 需要中文 toggle.

```
KEY="Administer IV hydrocortisone" node render-check.mjs file:///…/dist/index.html out gemini_b1_05 "given immediately and without waiting" "首要措施是立即静脉给予氢化可的松" "200 mL/h 只相当于维持速度"
gemini_b1_05 | result: Correct answer | expected strings: [["given immediately and without waiting",true],["首要措施是立即静脉给予氢化可的松",true],["200 mL/h 只相当于维持速度",true]]
```

No page errors. Screenshot: [post-EN-ZH-gemini_b1_05.png](post-EN-ZH-gemini_b1_05.png) (full Chinese expanded; hydrocortisone graded Correct, rationale and per-choice feedback render in EN and ZH).
