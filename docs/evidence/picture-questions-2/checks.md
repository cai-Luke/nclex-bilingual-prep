# Checks for One More Look

[Try the questions without answers](DOGFOOD.md) · [Bilingual packet](README.md) · [Ledger](../../../BANK-REVIEW-LEDGER.md#2026-12-28--one-more-look-picture-questions-batch-2) · [Picture comparison](../../../audit/visual-parity-rebaseline-2026-12-28T19-00-13-848Z/receipt.json) · [Monitor strip](../../../audit/visual-parity-rebaseline-2026-12-28T19-00-13-848Z/rendered/contact-sheet.png)

**Pending independent review.** All nine requested questions are present. Codex wrote and tested the candidates. Claude specified the intended answers. Neon is the requested independent clinical reviewer. Luke still needs to look at the rendered items and decide whether to merge.

The production build, picture checks and browser runs passed. [Three local tests also fail on fetched main](#failures-reproduced-on-fetched-main). No screen reader was run.

## Scope and preservation

Fetched `main` at `7d7955dd77d3e233f81539b4caa138316be90fe0`. The work order matched SHA-256 `cbdb99ce1852b854a7a35fb7011da416a94e0f0bdbb4135a5661c7dc833e2fa6`. The production build for this packet was `832834c916bbdb6b6e76e735a3736c2417faa362` on `codex/one-more-look`. The packet uses displayed choice order after promotion.

| Measure | Fetched main | Draft |
|---|---:|---:|
| GPT bank schema | 2.2 | 2.3 |
| GPT bank units | 815 | 824 |
| Study units across 13 banks | 1,984 | 1,993 |
| Standalone questions | 1,839 | 1,848 |
| Cases and embedded parts | 145 and 731 | 145 and 731 |
| Scored questions including case parts | 2,570 | 2,579 |
| Pictures and represented kinds | 210 and 15 | 219 and 16 |

- Compared every existing unit in bank order. All 815 original GPT objects and the other twelve bank files match main. A separate comparison covered each prior unit’s fingerprint, single-unit and whole-bank exports of the original population, layout, and scores for keyed and empty responses, including case parts. All 18 batch 1 items still export individually at 2.2.
- For every prior picture, compared SVG output in both languages, viewer descriptions where present, and the rendered React markup including accessible names with Chinese off, on tap and always. The comparison included the question-level self-checks. The two comparison files matched byte for byte, SHA-256 `5443405182394012ddda72dab0e1b346847cfbc6df0ee9d57971ce3f61ea68cb`.
- The [picture tests](../../../scripts/tests/picture-samples.ts) check all supported envelope versions against each picture’s minimum. Both validation and learner import reject lower versions, including 2.2 for the new pictures. At or above the minimum, export and reimport preserve the question and use the minimum on export. This covers the main question, its rationale, a case part, its rationale, a static exhibit and a stage exhibit. Bare uploads and mixed 2.2/2.3 figures are covered too.
- Searched the 1,984 existing units and 731 nested parts in English and Chinese, including options, explanations and case material. Each question page names its closest prior example and explains the difference.

## Bank and inventory

1. Checked quotes, normalization and validation on `gpt-picture-questions-2-2026-12-28.json` in the raw lane. A script asserted the starting GPT envelope and changed only `meta.schemaVersion` to 2.3 before consolidation. The raw gate, promotion, staged audit with integrity check, consolidation dry run and write, bundled validation and bundled audit passed. The [ledger](../../../BANK-REVIEW-LEDGER.md#2026-12-28--one-more-look-picture-questions-batch-2) records the raw and promoted hashes and removal of the temporary file under [P6](../../../DECISIONS.md#p6--application-one-more-look).
2. The raw gate reported insufficient samples for position and non-MCQ checks, including only four four-choice questions. The bundled audit retained the select-all distribution warning in `visual-canonical` and 953 text-hygiene notices across 114 older items. None named a new ID. The integrity comparison passed before cleanup. The final bundled audit reports insufficient input for that comparison because no raw file remains.
3. Confirmed drift with `npm run census:check`, ran `npm run census`, inspected [census.json](../../../census.json) and [BANK-CENSUS.md](../../../BANK-CENSUS.md) and reran the check successfully. `npm run provenance:banks` dated all 1,993 entries. Besides nine additions, the 18 batch 1 first-seen dates and ordinals now reflect the first-parent squash of PR #263 at `58004a71`. The other 1,966 entries match.
4. `npm run survey:promoted-visual-parity` yielded [219 records and zero blockers](../../../audit/promoted-visual-parity-survey-2026-07-16/survey-manifest.json). All 210 earlier records match. `npm run parity:rebaseline` used `4d63d95340b33a68b281d311125df60214d4330b` after registration and before adding the questions. Scope was `clinical_scene,burn_map,fetal_monitoring,lab_trend`. The receipt shows six scenes, a map, a monitor and a curve added, **210 unchanged, zero changed and zero removed**.

## Picture and scoring checks

- Prototyped and committed [breakfast](questions/01.md), [airflow](questions/02.md) and [the ruler](questions/03.md) first at `bc5c73d9`. Inspected 390 and 320 px captures in all three language settings including alternate states. The [recording](pictures/airflow.webm) shows play, pause, enlargement, replay and feedback. The stills follow the same three markers at the same times in each room. The geometry tests compare their positions with the animation and check the pen strokes against individual ruler ticks.
- [All 68 picture and response combinations](../../../scripts/tests/picture-questions-2-swaps.ts) scored as expected. The nine originals and twelve swaps each earned full credit only with their own proposed response. Changing just the plate, redness or sky preserved full credit for the original response. Each alternate failed the original picture metadata check. The pages show partial credit as well as full credit. Only the nine originals are in the bank.
- The map check reads the two shaded regions in each state. The total stays at 9%. The strip check measures the plotted peaks and nadirs on the shared time axis. Each event lasts 60 seconds with either zero or 30 seconds of delay. The glucose check compares nine plotted points with the 70 tick and dashed line, with no reference band. These checks support the visible comparisons. Independent review still needs to assess each proposed interpretation, especially the explicit walking plan in [06](questions/06.md) where published sequences differ.

## Built app

Playwright 1.66.1 drove Chromium and WebKit against the production build. Each browser answered every item in all eight rows, for **144 submissions** in total. The viewports were 1280 × 900, 390 × 844 and 320 × 640. Captures temporarily increase the height to include the entire card at the original width.

| Width | Theme | Chinese | Motion | Delivery | Response |
|---:|---|---|---|---|---|
| 1280 | Light | Always | Reduced | HTTP | Candidate key |
| 390 | Dark | Always | Reduced | Offline file | Alternate |
| 390 | Light | Off | Normal | HTTP | Candidate key |
| 1280 | Dark | On tap | Normal | Offline file | Alternate |
| 390 | Light | On tap | Reduced | Offline file | Candidate key |
| 1280 | Dark | Off | Normal | HTTP | Alternate |
| 320 | Light | Always | Reduced | HTTP | Candidate key |
| 320 | Dark | On tap | Normal | Offline file | Alternate |

- The [Study test](../../../scripts/tests/picture-questions-browser.mjs) starts with an isolated unanswered queue using the real IDs and fingerprints. It enters responses through the UI. Per engine, 36 attempts earned full credit and 36 earned less. The test compared saved responses and scores with the grader, checked bilingual feedback and the pictures there, then checked them again in the summary and Last Set after reloading. Learner progress labels in the captures have no effect on clinical review status.
- Each browser also rendered all 15 swaps and controls without submitting and compared prompt text outside the viewer. The text matched. Before Submit the test scans page text and accessibility snapshots for marked answers, conclusions, explanations, strategy and source metadata. It checks the neutral wording separately from the competing response options. It also checks the English image description and the separate `zh-Hans` description in reading order. A listening check of pronunciation and language changes remains outstanding.
- At 1280 px the six scenes and burn map sit beside the text. The fetal strip and glucose curve use the full width. At 390 and 320 px all nine stack above the text. The three new matrices fit their response columns alongside the rows. The browser harness centers each matrix cell before tapping to clear the sticky Submit bar. The bar itself is unchanged.
- The batch 1 swap suite and all 18 items in its six browser settings passed in both engines. The [sample suite](../../../scripts/tests/picture-samples-browser.mjs) also passed 48 combinations plus four fresh Study checks per engine. WebKit logged its local-file origin restriction on `manifest.webmanifest`. Offline scoring, summary and history worked without application exceptions.
- Followed the [answer-free guide](DOGFOOD.md) on the built app. Both engines listed the nine exact IDs first in Newest. Submitted and reset each in Live answer. The isolated profiles still had zero active sessions, completed sets, answer events and progress records.

## Saved progress from main

In each browser, used the main build to create a Last Set with a submitted answer, then completed one of two questions in a filtered Study session. Switched to the draft build at the same HTTP origin. Reopened Last Set with feedback and resumed `easy_burns_01` with its incorrect answer. The queue, position, fingerprints, answers, scores, attempts, displayed feedback, two answer events, progress and completed sets matched. Only the normal save timestamp advanced. Answered `easy_burns_02`, finished the session and verified the third event and original Last Set.

## Local verification

| Area | Passing checks |
|---|---|
| Schema and banks | `npm run validate-bank -- banks/*.json`, `npm run audit`, schema-bank, validation sweep, raw gate, promotion, consolidation, provenance, structured measurements, numeric fill-ins and unit labels |
| Pictures | `npm run test-visuals` including registry, kind-specific geometry, self-checks, strict parity, survey, both batches of swaps and all six version locations |
| Inventory and records | Census, coverage report, decisions format and conformance, topic population, licenses and vocabulary including a byte comparison with the exported vocabulary |
| App | `npx tsc -b --pretty false`, `npm run build` and `npm run validate:build-info`, grading, exam layout, matrix progress, case completeness, read-aloud, session navigation and start guard, review, storage migration, database and update checks. Vite retained its large-chunk advisory. |
| Workflow | Audit integrity, scope, IDs, references, stage references, positions, non-MCQ bias, raw and presentation normalization, text hygiene, vocabulary and authorial constraint checks |

### Failures reproduced on fetched main

The following three checks fail on both `7d7955dd` and the draft. The test expectations and historical snapshots are unchanged.

| Command | Result and investigation |
|---|---|
| `npm run test:rhythm-strip-audit` | [Line 18](../../../scripts/tests/rhythm-strip-audit.ts#L18) found 40 rows against 44 expected. This is the previously recorded failure. |
| `npm run test:vital-sanity-bounds` | [Line 192](../../../scripts/tests/vital-sanity-bounds.ts#L192) reports historical manifest drift. Freshly generated main and draft survey outputs matched byte for byte. |
| `npm run test:single-row-lab-panels` | [Line 217](../../../scripts/tests/single-row-lab-panels.ts#L217) reports historical survey drift. Compared freshly generated results outside the tracked snapshots. The draft adds only `gpt_picture_2_08` to the 24 prior candidates. Five earlier GPT records carry the new enclosing schema version. All other fields of the prior 24 match. |

## Replaying the browser checks

Build and start the preview as in [the guide](DOGFOOD.md). Use an installed Playwright with Chromium and WebKit or point `PLAYWRIGHT_MODULE` to its `index.mjs`. In another terminal run the following from the worktree. For captures, set `PICTURE_OUTPUT` to a separate empty directory per run.

```sh
for engine in chromium webkit
do
  PICTURE_BROWSER="$engine" npm run test:picture-questions-2:browser
  PICTURE_BROWSER="$engine" npm run test:picture-questions:browser
  PICTURE_BROWSER="$engine" npm run test:picture-samples:browser
done
```
