# MAINT-2026-12-27-FB01-KEPT-VISUALS

Held item **#17, visual necessity** (Luke 2026-12-27): "prefer fixes where a picture or visual is kept. You can even generate a new visual if necessary but these exams get monotonous with words only." So every exhibit here is **kept**, and the text is changed so the learner has to read it. This overrides the reviewers' strip-removal options (s24 D1/D2, W10 D, s32 Q45/Q46; Astra's text-only option for s26 Q39). Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude. Needs a non-Claude exact-head review; Luke clears any merge. No renderer or visual-spec change other than captions, so no parity rebaseline.

| Record | Source of wording | Change | Key |
|---|---|---|---|
| io_matrix_bowel_prep_deficit_08 (s26 Q10) | Astra S26 C9.1 stem + rows exact | rows now judge the displayed I&O record; rationale, feedback, strategy, visual justification new | c1,c1,c2,c1 unchanged |
| cap_gpt_2026_07_02_t03_005 (s26 Q14) | Astra C9.2 task sentence, rows, columns; R6a rationale exact | rows describe waveform features; feedback relabelled to the new columns | unchanged |
| ekg_b2_mc_04 (s26 Q39, SVT) | Astra C9.3 stem, caption, option B, C feedback; M3 adenosine line and 迷走神经刺激动作 | stem/caption no longer name SVT or the rate | B unchanged |
| rhy_afib_001 (s24 D1) | Neon/Workasaurus direction in S24-HELD-DECISIONS | ECG summary out of the stem; "suspected acute stroke"; c2 = notification or emergency escalation | unchanged |
| ekg_b2_matrix_10 (s24 D2, flutter) | new | the matching item named its answers in the rows; now a 5-row present/not-present matrix read off the flutter strip | **re-keyed** (r1 c1, r2 c2, r3 c1, r4 c1, r5 c2; column c3 removed) |
| ekg_b2_mc_02 (s32 Q45, AF) | new | stem and caption no longer name AF; rationale opens by reading the strip | B unchanged |
| ekg_b4_mc_04 (s32 Q46, pulseless VT) | new | stem no longer names VT/170; distractor D becomes "epinephrine, withhold shocks" so the strip decides shock vs no shock | C unchanged |
| ekg_b4_matrix_10 (W10 D) | new | row 1 becomes "Client 1: rhythm on the displayed strip" (VF); rows relabelled by client; PEA row says "organized rhythm" | unchanged |
| rhy_sinus_brady_001 (W10 D) | new | stem no longer lists P/PR/QRS/rate | A unchanged |

## For the reviewer
- **New wording (Claude)** is everywhere the table says "new", plus: s26 Q10 rationale/feedback/strategy; s26 Q14 r1/r2/r4 feedback; s26 Q39 opening rationale sentence, B and D feedback, strategy, glossary 瓦尔萨尔瓦动作 (to match Astra's option B).
- ekg_b2_matrix_10 is the only scoring change (3 → 5 points). The strip is atrial flutter, atrial 300/min, 3:1, ventricular 100/min; please check r4 ("more atrial waves than QRS complexes") and r5 (rate not above 150) against the render.
- ekg_b4_mc_04 distractor D: the reviewer should confirm "epinephrine 1 mg IV and withhold shocks" is clearly wrong for pulseless VT and doesn't create a second defensible answer.
- W10 D also listed `dka_potassium_glucose_04` (table duplicates the graph): left alone, since Luke prefers keeping visuals. `iot_fluid_challenge_output_divergence` (label overlap) needs a render check, not part of this PR.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these 9 records, 128 leaves; ID order unchanged; only key change is ekg_b2_matrix_10.
- `history-check.txt`: all PASS except the intended ekg_b2_matrix_10 re-key (same-score and same-ID checks FAIL by design; the designed recovery screen opens for canonical and partial resumes).
- Local full gate GATE_RC=0 (test-visuals included).
