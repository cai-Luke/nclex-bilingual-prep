# MAINT-2026-12-14-FB01-S08 render check

Built from this branch (`npm run build`) and opened from `dist/index.html` over `file://`. The Preview Lab is reached with `?dev=1`, in Newest mode. Each item was answered with its key and submitted, then "Show full Chinese" was clicked so the ZH text shows. The script is `render-check.mjs`, the same one used for MAINT-2026-12-13-FB01-S07-CONSTRUCT.

| Item | Screenshot | Strings found after Submit |
|---|---|---|
| `ekg_b3_mc_03` | [pr-ekg_b3_mc_03.png](pr-ekg_b3_mc_03.png) | The stem no longer describes the pattern. The strip shows progressive PR lengthening and a P wave with no QRS. Caption "Telemetry tracing". Note: this screenshot has a wrong option selected and only shows the key labelled; see [r2](r2/README.md) for a keyed attempt |
| `ekg_b3_sata_08` | [pr-ekg_b3_sata_08.png](pr-ekg_b3_sata_08.png) | No strip. Topic "Cardiovascular Disorders". Rationale "complete heart block" |
| `gpt_canonical_mc_sterile_field_048` | [pr-gpt_canonical_mc_sterile_field_048.png](pr-gpt_canonical_mc_sterile_field_048.png) | "turns away to answer a question", 回答问题 |
| `gemini_d5_06` | [pr-gemini_d5_06.png](pr-gemini_d5_06.png) | Topic "Discharge Planning & Handoff", full marks with the key |
| `opus_case_lithium_toxicity_bowtie` | [pr-opus_case_lithium_toxicity_bowtie.png](pr-opus_case_lithium_toxicity_bowtie.png) | "impaired eGFR", "The stem reports no vomiting", "which impairs airway protection", eGFR受损, 题干未提及呕吐或腹泻 |

The code-status ZH change and the other topic moves are checked against the bank: `代码状态` appears in no canonical bank.
