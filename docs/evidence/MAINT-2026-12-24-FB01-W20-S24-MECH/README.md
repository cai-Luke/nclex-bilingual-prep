# MAINT-2026-12-24-FB01-W20-S24-MECH evidence (r2)

Scope at r2: Q30 `gpt_u6_matrix_cloze_2026_06_09_matrix_shift_report_priority_14`, Q17 `gemini_ppt_ngn_2026_06_22_q5`, Q56 `gemini_jun05_a_sata_preeclampsia_31`, Q45 `gemini_b1_08`. Q52 was removed (held).

- `history-check.txt`: `npx tsx docs/evidence/MAINT-2026-12-24-FB01-W20-S24-MECH/history-check.ts 49e3d10 <bank:id>...` for the 4 records. ALL PASS, including exhaustive response-set scoring. Only Q30's fingerprint changes.
- `r2-<id>-pre.png` / `r2-<id>.png`: Preview Lab on a local build of the r2 branch, element captures of the question card with the app header hidden and ZH revealed, before and after a full-credit submit. Checked strings (all PASS):
  - Q30: "five clients" / 五名患者 present before submit, "four clients" absent; 5 of 5 points.
  - Q17: no "- s2" / "- s6"; "Blood pressure (112/68 mmHg) is stable" / 血压（112/68 mmHg）稳定; 3 of 3 points.
  - Q56: new strategy EN/ZH and option A feedback EN/ZH present; "indicates cerebral edema", "pathopharmacology", 病理药理 absent; 4 of 4 points.
  - Q45: topic "Endocrine & Neurological Disorders" shown before submit, "Renal & Gastrointestinal Disorders" absent; 4 of 4 points.
