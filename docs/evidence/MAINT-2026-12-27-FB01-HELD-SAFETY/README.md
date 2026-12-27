# MAINT-2026-12-27-FB01-HELD-SAFETY

Batch 1 of the held-item owner dispositions Luke approved on 2026-12-26/27 (project chat walkthrough). Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Producer: Claude (transcription from Astra Pro reports, plus two flagged new-wording edits). Needs a non-Claude exact-head review; Luke clears any merge.

| Record | Source of wording | Luke's disposition |
|---|---|---|
| gen_hpm_batch2_3 (s27 Q15) | Astra S27 Q15 Option A table | PCV20, key ID D kept (option text changes) |
| gemini_c7_08 (s27 Q42) | Astra S27 Q42 proposed values | r4 → plain steamed white rice |
| gemini_b9_02 (s30 Q9) | S30 field manifest lane O | hold metformin, eGFR 52, US label |
| gemini_jun05_a_mc_confidentiality_09 (s30 Q41) | S30 manifest lane O | keyed D reworded, no re-key |
| gemini_jun05_a_matrix_hip_precautions_50 (s30 Q32) | S30 manifest lane O | add prescribed precautions and 60° hip flexion |
| gemini_gap_hl_legal_ethics_05 (s30 Q45) | S30 manifest lane O | add the two facts (rails, digoxin hold) |
| gemini_c3_02 (s25 Q38) | Astra S25 K2 exact replacement package | full rewrite, key B,D,F and max 3 kept |
| gpt_gap_jun12_fib_thoracentesis_assessment_01 (s25 Q47) | Astra S25 K3 option (a) | drop blank b2, **max 2 → 1** |
| gemini_b5_10 (s27 Q48) | Astra S27 Q48 proposed values | ICU adult, reassess tolerance, aspirate per protocol |
| gemini_d7_06 (s26 Q27) | Astra S26 R4 redesign (stem, options A/D, feedback C/D) | easier key-preserving form, key C |
| gemini_jun05_a_sata_ocd_interventions_43 (s26 Q18) | Astra S26 R5 replacement set **+ one new sentence** | key B,C,D,E kept |
| gap_50_ppt_08 (s32 Q41) | **new wording** | state 24 hours after the dose; key 6.25% / 25 mg |

## For the reviewer (new wording or judgement calls)
1. **OCD rationale, added sentence (Luke's request):** EN "Not forcing an early stop is different from encouraging the ritual: early in treatment the nurse tolerates it while assessment and the agreed plan are established, without reinforcing it." ZH "治疗初期不强制中止仪式行为并不等于鼓励这种行为：在完成评估和共同制定计划的过程中，护士容许其进行，但不予强化。"
2. **gap_50_ppt_08** stem and cloze sentence now name 24 hours after the dose and first-order elimination (EN/ZH new).
3. **gemini_d7_06:** Astra asked that the general rationale stress *unnecessary* invasive devices but gave no text; rationale.correct is unchanged. Supply wording if needed. Astra's topic suggestion (Standard Precautions & Hygiene) is left for the topic bundle.
4. **Thoracentesis:** removing b2 changes the point maximum 2 → 1. Old saved answers no longer fit, so an in-progress set holding it opens the designed recovery screen (see history-check: the 5 FAILs are this intended scoring change).
5. **gemini_c3_02:** Astra's package rewrites five options' facts with the same IDs and key B,D,F.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these 12 records changed; ID order unchanged; the only key/acceptable change is the thoracentesis blank removal.
- `history-check.txt`: exhaustive old-vs-new scoring identical for the other 11 records; all 12 fingerprints change, so in-progress sets holding them open the designed recovery screen.
- Generator `gen1.py` (+ `ap.py` report parser): every value is read from the named source file at generation time, except the two flagged new-wording edits.
- r1 local gate GATE_RC=0 (that gate omitted several workflow steps; r2 runs every one, below).

## r2 (Astra Pro RETURN at 813c23e)
- **S32 Q41 gap_50_ppt_08 stem**: Astra's exact EN/ZH (single 400 mg dose 24 hours ago; immediate and complete absorption, constant 6-hour half-life, no further doses). Fingerprint now `fnv1a64-v1:55c614441bd7dba5`, Astra's predicted value. Cloze, dropdowns, keys `1:o1`, `2:o1` and feedback unchanged. Q41 stays uncredited (no retroactive coverage).
- **S26 Q27 gemini_d7_06 rationale.correct**: Astra's exact EN/ZH (avoid *unnecessary* invasive procedures; no catheter indication here; no rectal temperatures or suppositories). Fingerprint unchanged (rationale only). Supersedes reviewer note 3 above.
- Patch `2026-12-27-fb01-held-safety-r2-gemini.ts` (2 ops), generator `gen1r2.py`.
- `field-delta-check.txt`: 169 differences across the same 12 records, as Astra predicted; the thoracentesis `blanks` and `rationale.byChoice` arrays (2→1) are listed as resized arrays.
- `history-check.txt` (r2 conversion-aware checker): ALL PASS (2 intended changes). Thoracentesis runs as an owner-approved conversion: stored 2/2 and 1/2 scores kept, completed entries classed "changed", resumes recover, the new key scores 1/1, and the key/blank-set difference is reported as INTENDED CHANGE (r1 showed these as 5 FAILs). Surviving blank: b1 `acceptable` ["pneumothorax","气胸"] identical before and after, no `numeric` before or after; only its prompt text changed (r1 wording). The removed b2 is the X-ray timing blank.
- **Browser old→new recovery check** (`browser-recovery/`): `seed-thor.ts`, run in a 604054b worktree, builds a completed set (thoracentesis 1/2 + an unchanged control item 1/1) and an in-flight set (thoracentesis submitted 2/2) with the 604054b app code. `thor-browser.mjs` serves the 604054b build, seeds that state into IndexedDB and checks the old app (review 2 of 3 points, thoracentesis 1 of 2, set resumes normally with 2 blanks); then serves the r2 build (`2e89eed`) on the **same origin and browser profile** and checks: review still 2 of 3 points with thoracentesis 1 of 2 and "This question has changed since this set"; Continue set opens "This set needs recovery" listing the item; a fresh attempt (new profile, Preview Lab) shows one blank and full marks for "pneumothorax". 10/10 checks PASS (`thor-browser.txt`), with screenshots of each screen.
- Gates: every Promotion Gate workflow step run locally plus tsc, strict validate-bank on all 13 banks and 8 extra suites.
