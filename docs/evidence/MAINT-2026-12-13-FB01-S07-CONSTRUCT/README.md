# MAINT-2026-12-13-FB01-S07-CONSTRUCT render check

`dist/` built from this branch (on main `e81c2d0`), `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900, `render-check.mjs` (copied from MAINT-2026-12-13-FB01-GAGENT). Each item was answered with its key and submitted. A second, negative submit was run on the enteral item. "Show full Chinese" was expanded. No page errors. The device-screen labels render as page text, so an absent label means the setting is gone from the screen.

```
dev_enteral_volume_shift_01 | result: Full marks this attempt · Removed from Needs review | expected strings: [["Rate",true],["Duration",true],["VTBI",false]]
dev_enteral_volume_shift_01 (FILL=599) | result: Not fully correct · Needs review (see neg-dev_enteral_volume_shift_01.png)
dev_pca_max_dose_basal_01 | result: Full marks this attempt · Removed from Needs review | expected strings: [["Current PCA pump settings",true],["1 hr limit",false],["Lockout",true]]
ekg_b2_mc_05 | result: Correct answer | expected strings: [["SVT monitor strip",false]]
ekg_b4_mc_03 | result: Correct answer | expected strings: [["Which rhythm is present?",true],["wide and uniform (0.16",false],["whereas this strip is regular",true]]
cap_02 | result: Correct answer | expected strings: [["palpable pulse",true],["gurgling over the epigastrium",false],["传感器连接正确",true]]
```

Visual parity receipt: `audit/visual-parity-rebaseline-2026-12-13T18-23-10-466Z/receipt.json` (scope device_screen and rhythm_strip). Two records changed and one was removed, all content-caused. The renderer is unchanged. The `device_screen` derived values stayed the same (600 mL and 1.4 mg) with no self-check errors.
