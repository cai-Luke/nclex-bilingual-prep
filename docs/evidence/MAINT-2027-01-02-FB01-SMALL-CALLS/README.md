# MAINT-2027-01-02-FB01-SMALL-CALLS

Luke approved these three picks on 2027-01-01. Base `dec70ef94b18f5476906d748c10d38c18931ae64`. Producer: Claude.

| Question | Approved pick | Who wrote the text |
|---|---|---|
| gemini_d8_08, blood gas interpretation | Workasaurus's version (W10 B6) | Workasaurus, exact EN/ZH; the one glossary definition is Claude's |
| gpt_case_overdue_preventive_screening_01_bowtie, overdue screening | drop "limited health literacy" (s24 D3) | Claude, except action bt_a3 and feedback bt_a3 and bt_c3, which are Astra Pro's exact text from the PR 211 review |
| gemini_c2_09, constructive coping | replace the debatable keyed choice (s21 Q29) | question sentence and option B are Workasaurus's; the other options, rationale, feedback, strategy and glossary are Claude's |

## What changed
- **Blood gas:** the columns now name an acute pattern or an appropriate compensation instead of "uncompensated" and "fully compensated". Row 1 is PaCO2 53 and HCO3 25; row 2 is pH 7.32, PaCO2 32 and HCO3 16, which matches Winter's formula.
- **Overdue screening:** the keyed condition is "Overdue preventive screening with an unsafe plan to delay reporting new symptoms". A failed teach-back does not establish limited literacy, and the stem says the earlier barriers were addressed. "Stage 3" is gone from the stem and from bt_a3.
- **Coping:** the question asks for constructive responses that preserve functioning and safety. Every keyed option now shows a good outcome, and option E now interferes with treatment.

## What did not change
Keys (gemini_d8_08 r1:c1, r2:c3, r3:c4, r4:c2; overdue screening bt_c1, bt_a1, bt_a2, bt_p1, bt_p2; coping A, B, C), answer IDs, order, item types and point maxima (4, 5 and 3).

## For the reviewer
- **Blood gas:** please recompute each row and confirm that only one column fits it. Workasaurus wrote this text, so Workasaurus should not be its only reviewer.
- **Overdue screening:** the new bt_c1 restates facts from the stem. Please say if it is too easy or if the condition zone still works.
- **Coping:** the feedback names suppression (压制) and identification. Please check the Chinese terms and that C is a fair keyed choice now that the child tells a teacher.

## Evidence
- `field-delta-check.txt` / `field-delta.json`: three records, 82 leaves, no key, ID or type change.
- `history-check.txt`: ALL PASS. Scores are identical on the old and new records. Three fingerprints change, so in-progress sets holding one open the recovery screen.
- Local Promotion Gate steps, strict `validate-bank`, `test:grading` and `test:glossary-match` all passed.
