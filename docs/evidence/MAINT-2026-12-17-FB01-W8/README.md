# MAINT-2026-12-17-FB01-W8

Preview Lab ran in Chrome on the local production build at `file://…/dist/index.html?dev=1`. In Live mode, each question was submitted with the key, reset, then submitted with a wrong response. Chinese display was Off for EN and Always for EN/ZH. Each keyed attempt earned full marks and each wrong attempt showed “Not fully correct.”

IDs below are stored IDs. Preview Lab assigns its own display letters.

| Item | Question | Key / wrong response | EN | EN/ZH |
|---|---|---|---|---|
| A1 | `gen_psi_batch2_08` | B / A | [key](A1-en-key.png) · [wrong](A1-en-wrong.png) | [key](A1-en-zh-key.png) · [wrong](A1-en-zh-wrong.png) |
| A2 | `gemini_c9_06` | B A D C / C D A B | [key](A2-en-key.png) · [wrong](A2-en-wrong.png) | [key](A2-en-zh-key.png) · [wrong](A2-en-zh-wrong.png) |
| B1 | `gemini_ppt_ngn_2026_06_22_q6` | All five keyed / five distractors | [key](B1-en-key.png) · [wrong](B1-en-wrong.png) | [key](B1-en-zh-key.png) · [wrong](B1-en-zh-wrong.png) |
| B2 | `gemini_d9_01` | B / A | [key](B2-en-key.png) · [wrong](B2-en-wrong.png) | [key](B2-en-zh-key.png) · [wrong](B2-en-zh-wrong.png) |
| B6 | `gemini_p9_mc_04` | D / A | [key](B6-en-key.png) · [wrong](B6-en-wrong.png) | [key](B6-en-zh-key.png) · [wrong](B6-en-zh-wrong.png) |
| B11 | `gemini_d4_06` | D / C | [key](B11-en-key.png) · [wrong](B11-en-wrong.png) | [key](B11-en-zh-key.png) · [wrong](B11-en-zh-wrong.png) |

The checks compared the rendered stems, response text, rationales, per-choice feedback and strategies with the banks and checked for horizontal overflow. B10 also passed all four live checks because the Chinese action text changes its fingerprint. The 24 PNGs cover the six requested items. B3–B5 and B7–B9 were checked in the bank diff.

## Initial checks at `3ae2102` against `505d54c4e159d7e7a5d7fb3a25165e2c5f4d12e4`

- The by-ID comparison across 1,966 top-level questions found only the 13 listed in the [ledger](../../../BANK-REVIEW-LEDGER.md#maint-2026-12-17-fb01-w8--wave-8-s11-and-s03-repairs). Only the 54 authorized text fields and one glossary entry differed. Keys, order, IDs, visuals and all other fields matched. Seven fingerprints changed, including B10.
- All 13 banks validated. Audit output matched the base byte for byte, including the existing warnings and insufficient raw integrity evidence. Census check, TypeScript, production build, visual suite, coverage report and decision conformance passed. No census regeneration.
- The repo has no `npm test` script. Of 62 `test:*` scripts run, 59 passed. The historical `test:db-v7:browser` needs separate legacy worktrees and writes outside this scope. It was excluded.
- Three failures reproduced with the base bank inputs. `test:rhythm-strip-audit` found 45 rows against 44 expected. `test:vital-sanity-bounds` and `test:single-row-lab-panels` reported stale manifests. All three generated outputs matched the base byte for byte.

## B8 correction after Neon's review of `3ae2102850066ebd67d889dd7776383a54638116`

- Only `gemini_jun05_a_sata_airborne_precautions_03` feedback `rationale.byChoice[D].en` and `.zh` changed. Substituting those two strings in the reviewed bank reproduced the new file byte for byte. All other banks matched. The PR still changes 13 records and the same seven fingerprints relative to main.
- The W8 script reproduced the same Gemini bank from the base with default options and from the reviewed head with `--b8-return-only --strict-parity`. Reapplying the correction failed without writing.
- Stored order `B D C E A`, key `A B C E` and fingerprint `fnv1a64-v1:c198d02b2e6df20e` stayed fixed. Scores and verdicts matched on all 32 subsets. Preview Lab showed the revised feedback in EN and EN/ZH, with 4/4 for the key and 0/4 for D alone.
- All-bank validation, audit, census check, TypeScript and build passed. Audit output remained byte-identical. The focused `test:*` runs for schema-bank, grading, review-memory, shuffle, audit-references, text-hygiene and glossary-match passed. The three earlier baseline failures remain documented above.
