# Q41 visual-necessity check (Astra C6 acceptance condition)

**Record:** `cap_gpt_2026_07_02_t01_002`. The flat capnography payload is unchanged: kind capnography, pattern flat, EtCO₂ 0, RR 10, duration 15 s. `stem-cue-scan.txt` confirms the payload is identical.

## 1. Figure removed

The scan in `stem-cue-scan.txt` covers the stem and options that a learner sees before submitting.

- **Old record.** Four bedside placement findings appeared before submit: no chest rise, epigastric gurgling, absent bilateral breath sounds, and condensation in option C.
- **New record.** Those findings are all gone.
  - The only remaining match is "breath sounds" inside option D's action, "reassess breath sounds". That names an action, not a finding.
  - In ZH, 二氧化碳 remains only in the device name (二氧化碳监测仪) and the figure label.
- **What the stem now says:** an adult with a pulse, straight after intubation; mask ventilation went easily; the capnograph works; no disconnection or leak.
- **Result:** with the figure removed, nothing tells the learner whether exhaled CO₂ is present. The learner can't choose between C (keep ventilating, check depth, secure) and A/B/E (treat placement as unconfirmed, remove, rescue with bag-mask, prepare to reintubate). The keyed set **cannot be resolved without the figure**, so the figure is necessary.

## 2. Counterfactual: sustained normal waveform, same revised stem

| Option | Flat trace (stored) | Sustained normal trace |
|---|---|---|
| C, continue ventilating, check depth, secure | Wrong | Becomes the appropriate action |
| A, B and E, unconfirmed tube, removal, rescue and reintubation setup | Correct | No longer indicated |
| D, advance 2 cm | Wrong | Still wrong without a depth indication |

The right response changes materially, which meets Astra's acceptance condition.

## 3. Limits

- This check is reasoning about the record. No learner trial was run.
- The 15-second trace at 10 breaths/min shows about 2.5 cycles. The record does not claim a multi-breath confirmation sequence, as Astra notes.
- No renderer or payload change was made.
- Claude produced this repair, so an independent reviewer should confirm this check.
