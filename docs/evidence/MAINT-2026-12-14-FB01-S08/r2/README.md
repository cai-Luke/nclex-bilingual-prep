# MAINT-2026-12-14-FB01-S08 r2 render check

Same setup as r1: `npm run build`, `dist/index.html` over `file://`, and Preview Lab with `?dev=1` in Newest mode. Each item was answered with its key and submitted, and "Show full Chinese" was clicked.

| Item | Screenshot | Result |
|---|---|---|
| `ekg_b3_mc_03` | [pr-ekg_b3_mc_03.png](pr-ekg_b3_mc_03.png) | The keyed option C, "Second-Degree AV Block Mobitz I (Wenckebach)", is selected. The result reads "Selected · Correct answer" and "Full marks this attempt". This replaces the r1 screenshot, which had a wrong option selected |
| `opus_case_lithium_toxicity_bowtie` | [pr-opus_case_lithium_toxicity_bowtie.png](pr-opus_case_lithium_toxicity_bowtie.png) | Keyed tokens, result "Correct". Strings found: "regardless of the lithium level", "It does not wait for IV fluids to fail", "obtundation is itself an indication", 无论锂浓度多少, 并非必须先失败的试验 |
| `gpt_visual_smoke_2026_06_12_matrix_io_totals_06` | [pr-gpt_visual_smoke_2026_06_12_matrix_io_totals_06.png](pr-gpt_visual_smoke_2026_06_12_matrix_io_totals_06.png) | The flowsheet shows "PO water 120" with no totals row (`showTotals: false`). It is shown before Submit |
