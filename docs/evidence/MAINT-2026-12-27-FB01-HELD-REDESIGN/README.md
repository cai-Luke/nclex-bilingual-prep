# MAINT-2026-12-27-FB01-HELD-REDESIGN

Batch 3 of the held-item owner dispositions Luke approved on 2026-12-26/27: four redesigns whose wording is **new, written by Claude**, so every learner-facing string here needs a non-Claude clinical and bilingual review. Base `604054b50c32ad17529adc5f7d6183faaca1160a`. Luke clears any merge.

| Record | Luke's disposition | What changed | Scoring |
|---|---|---|---|
| gen_sic_batch1_07 (s26 Q23) | #8: redesign around compromised circulation in wrist restraints | Stem is now a cool, pale, numb hand in a wrist restraint; "what first?" Option IDs A–D kept, all text new | key **A** kept (ID), max 1 |
| gen_psi_batch1_7 (s31 Q59) | #15 A: add mutism; blank 2 → psychomotor; rationale notes the older "positive" label | Stem adds mutism and describes waxy flexibility (Astra S31 A7 basis); dropdown 2 o1 "positive" → "psychomotor" | keys o1/o1 kept, max 2 |
| gap_50_bcc_12 (bladder scan) | #18: protocol-application MC, Workasaurus S21 text | fill_in_blank → **multiple_choice**; stem is Workasaurus's exact EN/ZH; option A is Workasaurus's key concept | key A, max 1 |
| gap_50_mc_13 (wrong dose) | #18: MC on the response after a wrong dose; route-neutral ZH | fill_in_blank → **multiple_choice**: "which action first?" (assess the client) | key A, max 1 |

## For the reviewer
- **All option, rationale, feedback and strategy text in these four records is new Claude wording** except: the bladder-scan stem and option A (Workasaurus S21 A12/B4, exact), and the route-neutral ZH clause 护士给患者的药物剂量有误 (GPT Pro W9 A4).
- **Restraint:** the key releases the restraint "with enough staff present for safety" because the client was restrained for violence; please confirm this is the right first action and that the two-finger fit sentence is acceptable.
- **Catatonia:** rationale states the diagnosis usually needs at least three signs (BAP consensus, per Astra) and that ICD-11 places catatonia among psychomotor disturbances; it notes older texts called it a positive symptom.
- **Bladder scan:** the stem names the action that the protocol calls for (Workasaurus's design tests choosing the symptomatic vs asymptomatic threshold). Luke's cue rule says a stem may give numbers but not the tested action; please confirm this design is acceptable or reword the stem.
- **Wrong dose:** "notify the provider" is a true but second step; please confirm "assess first" is the single best answer. The rationale says the incident report is not mentioned in the medical record and that its deadline is set by facility policy (no universal 24 h).
- The two converted records keep their glossary; new keys `options` and `correct` sit after `glossary` in the JSON (order is cosmetic).

## Evidence
- `field-delta-check.txt` / `field-delta.json`: exactly these 4 records, 58 leaves; ID order unchanged; type and key leaves change only on the two converted records.
- `history-check.txt`: restraint and catatonia score identically on old and new records (exhaustive PASS). The two conversions FAIL the same-score and same-type checks **by design** (fill_in_blank → multiple_choice); all four fingerprints change, so an in-progress set holding any of them opens the designed recovery screen (PASS lines for both canonical and partial resume).
- Census regenerated (fill_in_blank −2, multiple_choice +2). Local full gate GATE_RC=0.
- Learner-UI captures are not included in this draft; the reviewer can ask for them.
