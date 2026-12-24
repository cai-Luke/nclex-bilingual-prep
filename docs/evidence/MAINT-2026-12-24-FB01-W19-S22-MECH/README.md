# MAINT-2026-12-24-FB01-W19-S22-MECH evidence

- `history-check.ts` / `history-check.txt`: saved-attempt handling for all 7 changed records (ALL PASS, 72 PASS lines).
  Run: `npx tsx docs/evidence/MAINT-2026-12-24-FB01-W19-S22-MECH/history-check.ts 530422caaa93377570ffecce8b48a39f0f123e88 gpt:gpt_case_svc_syndrome_01_bowtie gemini:gemini_c10_05 visual:ekg_b3_mc_09 visual:ekg_b4_sata_09 visual:ekg_pacer_failure_to_capture_2026_07_01 hard-cases:gpt_case_gbs_respiratory_compromise_01_bowtie gemini:gemini_c7_01`
- Fingerprints: only Q25 `gemini_c10_05` changes (option ZH text is part of it): `7735909b93447f03` -> `858be12638216220`. Stored scores are kept, completed history is marked changed, an in-progress set goes to recovery; nothing is regraded. The other six are unchanged.
- `pr-gpt_case_svc_syndrome_01_bowtie.png`: Preview Lab, keyed bowtie submitted, EN+ZH feedback shows the shortened A3 and condition text.
- `pr-gemini_c10_05.png`: keyed cloze submitted, ZH option shows 特伦德伦堡卧位.
- `render-check.mjs`: the Playwright script (env KEY, KEYSEL, FILL, BOWTIE).
