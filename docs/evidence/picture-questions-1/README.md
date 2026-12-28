# Picture questions · Batch 1

**Candidate only · Pending independent review.** Codex produced the questions and drawings. Neon is the requested independent clinical reviewer. Luke decides whether the rendered batch may merge.

The 18 standalones include 11 multiple choice, three select-all, three matrix and one cloze. Two are easy, seven medium and nine hard. All reuse existing topics.

[Built-app checks](checks.md) · [Drain recording](pictures/drain.webm) · [Swap regression](../../../scripts/tests/picture-question-swaps.ts)

Open an item to compare its rendered pictures, proposed keys, full learner text, feedback and short source excerpts. The letters and row numbers match the bundled display order after promotion. The linked screenshots show actual study and answer states. The drain pairs use the paused storyboard so the timing remains visible in a static review.

## Questions

| Item | Format | Picture |
|---|---|---|
| [01 · Water seal after ambulation](questions/01.md) | Multiple choice | `chest_drain` |
| [02 · Two active chambers and an hourly entry](questions/02.md) | Matrix | `chest_drain` |
| [03 · Handoff during a water-seal trial](questions/03.md) | Multiple choice | `chest_drain` |
| [04 · Change in breathing after surgery](questions/04.md) | Multiple choice | `chest_drain` |
| [05 · Drainage after traumatic pneumothorax](questions/05.md) | Select all | `chest_drain` |
| [06 · An apparently full antibiotic bag](questions/06.md) | Multiple choice | `equipment_setup` |
| [07 · What a pump program can tell us](questions/07.md) | Multiple choice | `equipment_setup` |
| [08 · Restarting a secondary infusion](questions/08.md) | Matrix | `equipment_setup` |
| [09 · Reservoir and flowmeter](questions/09.md) | Select all | `equipment_setup` |
| [10 · Drainage after transport](questions/10.md) | Multiple choice | `equipment_setup` |
| [11 · Position during gastric feeding](questions/11.md) | Multiple choice | `equipment_setup` |
| [12 · A supervised speaking-valve trial](questions/12.md) | Multiple choice | `equipment_setup` |
| [13 · Chest pressure in the emergency department](questions/13.md) | Cloze | `rhythm_strip` |
| [14 · Reporting a monitored rhythm](questions/14.md) | Multiple choice | `rhythm_strip` |
| [15 · Two diuretics before the morning dose](questions/15.md) | Multiple choice | `rhythm_strip` |
| [16 · Gastrointestinal losses and renal clearance](questions/16.md) | Select all | `rhythm_strip` |
| [17 · Fundal check at six hours](questions/17.md) | Multiple choice | `fundal_position` |
| [18 · Fundal descent on day 3](questions/18.md) | Matrix | `fundal_position` |

## How to read the swaps

Each alternate fixture changes the picture while keeping the prompt, options, glossary and any other pre-answer text fixed. The unchanged grader awards full credit to the proposed responses for their respective fixtures. Crossed responses do not receive full credit. Shared matrix rows, cloze blanks and select-all responses can retain partial credit. The alternative is evidence only and is absent from the bundled bank.

The keys are clinical proposals. The test checks the pictures, metadata, responses and grading mechanics. Independent review must determine whether the proposed judgments hold for each pictured state.

## Points for clinical review

- [05](questions/05.md) distinguishes intermittent air passage from evidence of its source. The observer still checks the client and system.
- [07](questions/07.md) replaces a claim about the majority fluid with a question about delivery risk. Bag heights cannot establish actual drug volume.
- [13](questions/13.md) keeps the 12-lead response urgent with either ST position. [15](questions/15.md) and [16](questions/16.md) require laboratory confirmation.
- [17](questions/17.md) and [18](questions/18.md) use a patient-relative front view. The text supplies firmness. The drawing carries the position.

## Overlap checks

The comparison covered all bundled banks, including embedded questions. These were the closest instructional neighbors.

| Earlier material | What the new learner has to do |
|---|---|
| `claude_cs_jun06_chest_tube_rrp_01` | Locate each observation on a moving device, check an actual interval entry and choose a response as the pattern changes. |
| `gap_50_ppt_04` | Locate an open or closed clamp, compare fluid surfaces, and distinguish the programmed mode from actual delivery. |
| `gen_bcc_batch1_6`, `gap_50_bcc_09`, `claude_a_sata_tracheostomy_09` | Check attachment to a movable rail, measure the bed angle during feeding, or trace the exhalation path. |
| `ekg_b5_mc_01`, `ekg_b5_mc_07`, `ekg_b5_mc_09`, `gpt_u3_labtrend_2026_06_09_or_hyperkalemia_progression_06` | Measure one lead or compare waveform shapes in the presence of opposing risks. There is no disclosed potassium result or named ST change in the stem. |
| `claude_a_mc_postpartum_fundus_41` | Combine documented firmness with a plotted location, or interpret a post-void measurement on day 3. |
