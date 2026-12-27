# MAINT-2026-12-27-FB01-W10-CONSENSUS: 13 W10 consensus repairs (B6 held)

**Base:** `604054b50c32ad17529adc5f7d6183faaca1160a`. **Producer:** Claude. None of the 13 records is Claude-authored.
**Authority:** Luke's walkthrough item #19 (2026-12-27): "punt that to Workasaurus and Neon, see if they come to a consensus. See if anything remains after." Workasaurus relayed for Luke (03:13Z): "Draft only the agreed 13 W10 consensus items; B6 stays held."
**Sources:**
- `W10-CONSENSUS-604054b.md`: the reconciliation that selects the 13 drafting directions.
- `WORKASAURUS-W10-INDEPENDENT-604054b.md` (W), SHA-256 a2102b66…: the exact EN/ZH text.
- `W10-NEON-INDEPENDENT-ADJUDICATION-604054b.md` (N): only the B7 glossary leaf.

Draft only. It needs a non-Claude exact-head review and Luke's merge clearance.

**r2 (2026-12-27):** Astra Pro reviewed `db289eb` (`ASTRA-PRO-PR260-RETURN-db289eb.md`): 12 ACCEPT, 1 RETURN. The only change is A3 `highlight.segments[4]` (s5/H4) EN and ZH, replaced with the reviewer's exact text, so H4 describes one isolated, clinic-advised acetaminophen dose rather than possible recurring nightly use. s2 stays selectable, the key stays s3,s4, max 2. B6 stays held. Patch, field delta, history check, A3 probe and captures are regenerated; the A3 fingerprint is now `cab33672fc6a1469`, and the 32-subset scores are unchanged.

## What changed (exact text; generator `gen21.py`, patches `2026-12-27-fb01-w10-consensus-{gemini,gpt}.ts`, 29 + 6 ops)
| Item | Record | Fields | Key / max |
|---|---|---|---|
| A2 | trad_ppt_24 | stem (routine peripheral, adult, K 3.0; no rate in the stem), rationale.correct, feedback B/C | B,C,D / 3 kept |
| A3 | gpt_pharm_easy_medium_2026_06_21_a_highlight_warfarin_rec_07 | stem, **highlight.correct s2,s3,s4 → s3,s4**, **segments[4] (s5/H4) EN/ZH (r2)**, rationale.correct, feedback s2 | **max 3 → 2** (both reviewers' rekey); s2 stays selectable; segment IDs/order kept |
| A4 | gen_rrp_batch1_08 | stem, options B/E/F, rationale.correct, feedback B/E/F, strategy | A,D,F / 3 kept |
| A5 | gemini_d7_09 | options B/C/E, rationale.correct, feedback B/C/E | A,B,D,E / 4 kept; old skip stays uncredited |
| B1 | gemini_jun05_a_sata_diabetes_sick_day_24 | options B/D, rationale.correct, feedback B/C/D, strategy | A,B,D,E / 4 kept |
| B2 | trad_ppt_02 | stem, rationale.correct, feedback A/D, strategy | A,B,C / 3 kept |
| B3 | trad_batchD_22 | stem, rationale.correct, feedback A/B/C/E, strategy | A,B,D / 3 kept |
| B4 | easy_adult_health_04 | stem, option C, rationale.correct, feedback C, strategy | C / 1 kept |
| B5 | gen_psi_batch1_1 | rationale.correct, feedback A/C/D, strategy | C / 1 kept |
| B7 | trad_batchC_05 | feedback C, strategy (W) + glossary[Passive Immunity].defZh (N, per consensus) | A,B,C,E / 4 kept |
| B8 | gpt_deepen_2026_06_22_moc_08 | rationale.correct, feedback s4, strategy | s4 / 1 kept |
| B9 | gpt_case_pressure_injury_prevention_mobility_01_bowtie | rationale.correct + feedback bt_cond_skin/ssi/dvt, bt_action_stopturns, bt_param_skin/hgb | zones / 5 kept |
| C | gemini_b9_01 | matrix row r4 (consensus neutral wording), rationale.correct, strategy | r1c1/r2c1/r3c2/r4c2 / 4 kept; old skip uncredited |

**Not applied:**
- **B6** gemini_d8_08 (held for Luke).
- **B9:** W's optional stem colour addition.
- **N's** alternative wording, except the B7 glossary leaf.

**No changes to:** categories, topics, visuals, grader, renderer or schema.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly 13 records and 138 leaves. ID order is unchanged in every bank. The only key or answer leaf that changes is A3 `highlight.correct` (3 → 2).
- `history-check.txt` (conversion-aware checker; A3 run as the approved rekey): **ALL PASS**.
  - The 12 non-rekeyed records score identically on every complete response set at base and head, with one full-credit set each.
  - Stored scores are kept. Nine fingerprints change, so their completed entries are classed "changed" and in-progress sessions recover. B5, B7, B8 and B9 are teaching-only and keep their fingerprints.
- `a3-highlight-probe.txt`: all 32 subsets of A3's five selectable segments (H1–H5), at base and head.
  - H2+H3 scores 2/3 at base and 2/2 at head; it is the only full-credit set at head.
  - H1 alone: 1/3 → 0/2. H1+H2+H3: 3/3 → 1/2.
  - Old submissions keep their stored scores; nothing is regraded.
- `rc21.mjs` + `rc21-spec.json` → `rc21.txt`: built app in Preview Lab. All 13 records were answered with the key and submitted. Each shows full marks, with the new EN rationale, ZH rationale, ZH stem and EN strategy on screen (13/13, 4/4 strings each; A3 also checks the r2 s5 EN, 5/5). Screenshots are in `cap-<id>.png`.
- Gates: every Promotion Gate workflow step run locally plus tsc, strict validate-bank on all banks and 8 extra suites.

## Credit
No retroactive credit. The A5 and C skips remain uncredited, and coverage stays 1,817/1,966.
