# MAINT-2026-12-24-FB01-S22-ECG evidence

Base `2623a5c56d56cdf1ba097c5ae249c4f68f78fd90`. The text comes verbatim from Astra Pro's s22 independent adjudication (SHA-256 `69332f34…085c3d`), sections Q12 and Q42.

- `before-*.json` / `after-*.json`: full bilingual records for `ekg_b3_mc_09` (Q12) and `ekg_b4_sata_09` (Q42), including the removed `visual` objects.
- `history-check.txt`: ALL PASS.
  - Every response set scores the same on the old and new record: all 4 for Q12 and all 63 for Q42.
  - Keys are unchanged (Q12 `C`; Q42 `B,C,D,F`), and so is the ID order (`C,A,D,B`; `A,E,B,D,F,C`).
  - The fingerprints match Pro's predicted values for text plus strip removal: Q12 `ea4917923fe412d1` → `a2a23cfcb15e8e46`, and Q42 `778342f6414a757b` → `3f271207b162ceed`. Stored scores are kept, history is marked changed, and nothing is regraded.
- `render-check.mjs` renders before and after submit, with ZH revealed:
  - `r1-*-pre.png`: there is no rhythm strip, and no feedback shows before submit.
  - `r1-*.png`: the keyed answer scores full credit, and the new teaching shows in EN and ZH.
  - These strings are absent: "requiring pacing", 需要起搏, "restore cardiac pacing", "ineffective for complete blocks", 葡萄糖酸钙不用于心脏传导阻滞, "asystole baseline", "damages the myocardium", and "is required to rule out".
  - The one `svg` counted in the card after submit is the result-status icon. The screenshots show no strip.
- Visual rebaseline receipt `audit/visual-parity-rebaseline-2026-12-24T04-23-45-570Z/`:
  - Before-ref is `2623a5c`. 2 snapshots are removed, 0 are changed, and 192 are unchanged.
  - The removed hashes are `f7856d5b…` for Q12 and `044bbe05…` for Q42. Both match Pro's report.
