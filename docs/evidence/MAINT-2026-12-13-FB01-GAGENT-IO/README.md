# MAINT-2026-12-13-FB01-GAGENT-IO render check

`dist/` built from this branch, `file://…/dist/index.html?dev=1`, Preview Lab → Newest → Live answer, 1280×900. `io-svg-check.mjs` reads the text of the rendered `io_record` SVG before Submit, then submits the key where one is given. No page errors. `io_mc_pulmonary_edema_diuresis_02` is an unchanged control: it keeps the default and still shows its totals.

```
gpt_visual_smoke_2026_06_12_fib_io_net_balance_04 | io_record SVG text: "0700-1500 shift Volume (mL) Intake PO water 360 0.9% NaCl IV 750 IV antibiotic 100 Output Foley urine 420 Emesis 150" | totals rows shown: false | key submit: Full marks this attempt · Removed from Needs review
gpt_visual_smoke_2026_06_12_mc_io_output_total_05 | io_record SVG text: "1500-2300 shift Volume (mL) Intake Tube feeding 480 Free-water flushes 180 Output Urine 525 JP drain 70 Loose stool 200" | totals rows shown: false | key submit: Correct answer
gpt_visual_smoke_2026_06_12_matrix_io_totals_06 | io_record SVG text: "2300-0700 shift Volume (mL) Intake D5W IV 600 PO ice chips 120 Output Urine 350 Nasogastric drainage 225" | totals rows shown: false | key submit: (not submitted)
io_fib_hf_net_balance_01 | io_record SVG text: "0700–1500 shift Volume (mL) Intake PO water 360 Soup 240 0.9% NaCl IV 500 IV piggyback antibiotic 100 Output Foley urine 560 Emesis 60" | totals rows shown: false | key submit: Full marks this attempt · Removed from Needs review
io_fib_postop_output_total_06 | io_record SVG text: "1500–2300 shift Volume (mL) Intake PO fluids 300 IV maintenance fluid 600 Output Voided urine 350 Chest tube drainage 180 Jackson-Pratt drainage 90" | totals rows shown: false | key submit: Full marks this attempt · Removed from Needs review
io_mc_pulmonary_edema_diuresis_02 | io_record SVG text: "0800–1200 reassessment period Volume (mL) Intake Sips of water 60 IVPB potassium replacement 120 Intake total 180 Output Foley urine 1680 Sputum basin estimate 30 Output total 1710 Net balance −1530" | totals rows shown: true | key submit: (not submitted)
```

Screenshots: `pr-<id>-presubmit.png`. The keyed values come from `meta.derived_values_keyed`, which `selfCheck` still verifies against the entries.
