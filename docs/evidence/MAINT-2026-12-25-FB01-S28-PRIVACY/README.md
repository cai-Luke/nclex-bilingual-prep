# MAINT-2026-12-25-FB01-S28-PRIVACY evidence

- **`history-check.ts` / `history-check.txt`** — ran against base `198e93660f3923b4b0f3a4cf2cbce8edfb36a1cc` (#218 head). Result: ALL PASS.
- **`cap-*.png`** — Preview Lab captures from this branch, Chinese shown. These captures do not establish the submit score.
  - **Q30:** captured after a submit selecting s4. The stem shows the directory opt-out in EN and ZH. The old "Information may only be shared" sentence is absent.
  - **Q32:** captured after a submit choosing D. It shows the new stem ("expressly objected") and D (留个口信). "Privacy is absolute" is absent.
- **Review range:** the PR targets `main` so that CI runs. Its commits sit on top of #218, so review `198e9366..head` for this group alone.
