# Checks for the 18 candidate questions

[Packet index](README.md) · [Review ledger](../../../BANK-REVIEW-LEDGER.md) · [Drawing comparison](../../../audit/visual-parity-rebaseline-2026-12-28T05-36-56-917Z/receipt.json) · [Four ECG strips](../../../audit/visual-parity-rebaseline-2026-12-28T05-36-56-917Z/rendered/contact-sheet.png)

**Pending independent review.** Codex prepared and tested the batch on `codex/picture-questions-1`. Neon is the requested clinical reviewer. Luke still needs to see the rendered drawings and decide whether the batch can merge. The checks below cover implementation and data integrity. They confer no clinical approval.

## What changed

Fetched `main` at `37f0308add9a0bdab5eadee14aa7eb30e373bc42`. The candidate app was built at `e540a406f87cb956b30e710bc2297d786f36cd33`. The packet uses that app's displayed choice order. Answer letters can differ from internal option IDs.

| Measure | Fetched main | Draft branch |
|---|---:|---:|
| GPT bank schema | 2.1 | 2.2 |
| GPT bank questions | 797 | 815 |
| Study units across 13 banks | 1,966 | 1,984 |
| Standalone questions | 1,821 | 1,839 |
| Cases and embedded parts | 145 and 731 | 145 and 731 |
| Scored questions including case parts | 2,552 | 2,570 |
| Visuals and represented kinds | 192 and 12 | 210 and 15 |

- Compared each prior question in its original bank and array position against main. All 1,966 objects, including their answers and embedded parts, matched. Only the 18 new entries use a 2.2 feature. The other 12 bank files are unchanged.
- Compared SVG strings by SHA-256 for every existing picture, including the 43 previous rhythm strips. All 192 matched. The [survey](../../../audit/promoted-visual-parity-survey-2026-07-16/survey-manifest.json) keeps every earlier record and adds 18. The three new kinds are assigned to the spatial and anatomical review tier. The four ECGs are assigned to the calibrated tracing tier.
- The raw file passed the quote and shape checks. The first eligibility check caught the newer envelope before promotion. A script changed only `meta.schemaVersion` on the receiving bank. The repeated raw gate, promotion, staged audit, dry run, consolidation and bundled audit passed. The temporary source was removed after its hashes and pending status were recorded. No other bank moved to 2.2.
- First confirmed census drift, regenerated and inspected both [census.json](../../../census.json) and [BANK-CENSUS.md](../../../BANK-CENSUS.md), then checked again. [Provenance](../../../banks-provenance.json) dated all 1,984 current IDs. Regeneration added 18 entries and dropped one stale entry for `gemini_jun05_a_or_thyroid_storm_40`. The December 8 BL-04 ledger entry records its earlier retirement and anticipates this cleanup. Every pre-existing active entry is unchanged.
- The reference for `parity:rebaseline` was `255d31e2`, after renderer registration and before the bank additions. This isolates the new content from the renderer work. The prior-file check allows a first appearance only for a kind absent from that rendered reference, present in the candidate and explicitly scoped. Previous hashes, all current registry files, causes and scope remain checked. The receipt shows five drains, seven equipment setups, two fundal positions and four strips added. It shows no changes or removals.

## What to look for in the pictures

- [The recording](pictures/drain.webm) shows item 01 in motion, paused with a storyboard, enlarged, restored and answered. The [water-seal diagram in Figure 17](https://www.rn.org/courses/coursematerial-98.pdf#page=14) shows pressure moving air down the submerged tube. During steady passage the gas path reaches the opening. For a burst, the narrow column clears to the opening before the first release at 0.4 s. It refills after the final release at 1.6 s. The illustrated cycle separates phases for teaching and supplies no measurement of a leak rate.
- Item [02](questions/02.md) shows both working chambers separately. The paired reduced-motion views use the same clock, with independent strips for the two chambers. For [05](questions/05.md), check whether the wording keeps the distinction between intermittent passage of air and proof of its origin. The picture has no respiratory phase marker.
- [07](questions/07.md) replaces the proposed question about the fluid making up most of the infused volume. [Health Quality Ontario, Table 6 discussion](https://pmc.ncbi.nlm.nih.gov/articles/PMC3377572/) allows mixed flow at unpredictable rates. The key addresses the risk of saline delivery and delay in the intended dose. Review the open clamps, fluid levels and stated one-channel pump assumptions together.
- The 390 px layout stacks all pictures. At 1280 px the drains, equipment and fundal views sit beside the text. ECGs use the full question width so the small squares remain readable. The three matrices keep the two response columns beside each row on the tested phone width. Original ECGs retain their prior markup. For [13](questions/13.md) through [16](questions/16.md), compare measured ST position and T/U morphology, including the alternative. For [17](questions/17.md) and [18](questions/18.md), use the client's own right and left. Only the text supplies firmness.

## Built-app checks

Playwright 1.66.1 drove Chromium and WebKit against the production build over local HTTP and offline `file://`. Each engine ran all 18 questions in every row. The two widths used normal viewports of 390 × 844 and 1280 × 900. Screenshots extend the viewport height temporarily to include the complete card without a sticky control obscuring the text.

| Width | Theme | Chinese | Motion | Delivery | Response |
|---:|---|---|---|---|---|
| 1280 | Light | Always | Reduced | HTTP | Candidate key |
| 390 | Dark | Always | Reduced | File | Alternate response |
| 390 | Light | Off | Normal | HTTP | Candidate key |
| 1280 | Dark | On tap | Normal | File | Alternate response |
| 390 | Light | On tap | Reduced | File | Candidate key |
| 1280 | Dark | Off | Normal | HTTP | Alternate response |

- The [question test](../../../scripts/tests/picture-questions-browser.mjs) seeds an empty Study queue with the 18 bundled IDs and their fingerprints in an isolated browser profile. It answers through the controls. For each engine, 54 keyed attempts received full credit and 54 alternate attempts received less than full credit. The test compares the saved response and points with the grader, reads the banner and feedback in each language setting, and checks each picture again in the end-of-set summary and reopened Last Set after a reload. The learner feedback about “Needs review” in screenshots is local study progress. The ledger status stays pending.
- A separate unsubmitted pass displays 18 temporary alternative pictures per browser and compares the rest of each prompt with the original. The [swap test](../../../scripts/tests/picture-question-swaps.ts) checks both authored keys, validates each fixture, rejects mismatched picture metadata and crosses the responses. This proves that the proposed keys differ and that scoring follows them. The clinical appropriateness of each key still needs independent judgment.
- Before submission the test scans rendered page text and the browser accessibility tree for grading labels, exposed keys, feedback, rationale, strategy and author metadata. It separately checks neutral stems, captions, glossary and picture wording for diagnostic or action clues. Item 04 describes earlier movement two hours before assessment. The answer choices offer competing interpretations. The descriptions state visible observations, including scale readings and movement.
- Each picture exposes one English image with controls outside its image role. Visible Chinese labels and controls use `lang="zh-Hans"`. The translated description sits separately in reading order, with the same language tag. The tests compare accessibility snapshots and language attributes with Chinese off, on tap and always. No screen reader was run. Voice switching and pronunciation still need a listening check.
- The [sample test](../../../scripts/tests/picture-samples-browser.mjs) passed 48 combinations per browser, plus four fresh Study checks each. It forces a parent render mid-play, checks SVG identity, verifies elapsed time and drawn motion through pause, play, enlarge and close, and checks the focus outline, scroll lock and print cleanup. A rapid modal close once left Chromium's nested water animation frozen. After synchronizing chamber clocks across the first paint, the 390 px reduced-motion sequence passed 20 consecutive additional Chromium runs.
- Saved a real 1,966-item Study session in Chromium on fetched main with `gemini_b2_04` already answered incorrectly. Reopened that state on the candidate at the same origin. The queue, index, ID, fingerprints, answer, result, score, attempt record and complete rendered answer text matched. The Next button advanced the session.
- WebKit reports an origin restriction loading `manifest.webmanifest` from a local file on both fetched main and the draft. The offline question, scoring, summary and history paths completed. Neither engine reported an application exception.

## Local verification

| Area | Result |
|---|---|
| Bank and schema | `npm run validate-bank -- banks/*.json`, `npm run audit`, `test:schema-bank`, `test:validate-sweep`, `test:promote`, `test:raw-gate`, `test:consolidate` and `test:bank-provenance` passed. |
| Picture contracts | `npm run test-visuals` passed, including six-location schema floors, metadata disagreement, geometry, measured ECG trace separation, 18 swaps, strict parity and the survey. `npm run survey:promoted-visual-parity` reported 210 records and zero blockers. |
| Documentation and inventory | `test:decisions-format`, `conform:decisions`, `coverage-report`, `census:check` and the topic vocabulary comparison passed. |
| Build and compatibility | `npx tsc -b --pretty false`, `npm run build` and build identity validation passed. The production build retains the large-chunk advisory. The other promotion-workflow checks and focused grading, import, storage, session and audit regressions passed. |
| Known failure | `npm run test:rhythm-strip-audit` failed on main and here at `scripts/tests/rhythm-strip-audit.ts` line 18. It found 40 rows and expected 44. The test and its expected count are unchanged. |

The excerpts in the packet are deliberately short. The publisher limited direct access to some pages, including the JACC guideline and the NCBI ST-segment chapter. I checked their indexed passages alongside the accessible clinical guidance linked in [13](questions/13.md) and [14](questions/14.md). Please check the full context during independent review.

The raw gate flagged small samples for answer-position and non-MCQ distribution analysis, including 11 four-choice items. The bundled audit passed with the same advisories as before consolidation. These cover the select-all distribution in `visual-canonical` and 953 text-hygiene notices across 114 older items. No batch ID appeared in those warnings.

To replay the browser checks, build the app and serve `dist` with `npx vite preview --host 127.0.0.1 --port 4173 --strictPort`. Use a local Playwright installation or set `PLAYWRIGHT_MODULE` to its `index.mjs`. Run `npm run test:picture-samples:browser` and `npm run test:picture-questions:browser` once with `PICTURE_BROWSER=chromium` and once with `PICTURE_BROWSER=webkit`. Set `PICTURE_OUTPUT` to an empty directory to capture question screenshots. Each command also exercises the local file build.
