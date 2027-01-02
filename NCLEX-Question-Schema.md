# NCLEX Bank — Canonical Question Schema

**schemaVersion: `2.0` — current/default authoring version.** This document is the canonical authoring and review contract; runtime behavior is implemented by `src/types.ts`, `src/schema.ts`, and the registered modules under `src/visuals/`. `1.0` standalone-question banks, `1.1` case-study banks, `1.2` visual banks, `1.3` highlight banks, `1.4` bowtie banks, `1.5` rationale-visual banks, `1.6` unfolding case-study metadata banks, `1.7` pacer-bearing rhythm-strip banks, `1.8` structured-measurement banks, `1.9` `io_trend` banks, `2.0` censored-value (`bound`) and structured-measurement `population` banks, `2.1` explicit typed-baseline boundary banks, `2.2` drawn-picture banks and `2.3` clinical-scene and opt-in picture banks remain supported. Support for 2.1 through 2.3 does not change the ordinary authoring default from 2.0. The `SchemaVersion` union in `src/types.ts` is the single source of truth for supported versions. Do not change shapes without bumping `schemaVersion` and writing a migration.

---

## Authority and enforcement split

This file is the current schema contract. Archived build specs and old generation prompts are orientation only; if they conflict with this file or the runtime sources, use the runtime sources and patch the stale markdown.

Deterministic mechanical rules belong in code:

- `src/schema.ts` validates enum values, glossary shape, item-type structures, schema-version floors, topic English-only, answer-key references, visual placement, and visual `selfCheck`.
- `npm run normalize-raw-bank -- banks/banks-raw/<file>.json` dry-runs safe raw-bank shape cleanup before validation. It currently normalizes `ngnSkill` spelling/casing to exact enum values, legacy glossary objects to `{ termEn, termZh, defZh }` when all three values are present, stale `meta.count`, and empty optional `rationale.visuals`.
- `npm run audit` covers reference/position/integrity/id gates that should not be reimplemented in prose prompts.

Semantic review follows the [Maintenance Charter](AGENTS.md#maintenance-charter) and `DECISIONS.md` P2. It covers clinical ambiguity, unsafe ordered-response sequences, stale guidelines, weak distractors, bilingual clinical parity, topic saturation, and whether a visual is educationally necessary.

---

## Bank envelope

A generated bank is one JSON object:

```json
{
  "meta": {
    "schemaVersion": "2.0",
    "exam": "NCLEX-RN",
    "topic": "echo of the requested topic",
    "category": "echo of the requested category, or 'mixed'",
    "difficulty": "echo of the requested difficulty",
    "count": 6
  },
  "questions": [ /* Question objects */ ]
}
```

The importer also accepts a bare `[ ... ]` array of Question objects (no envelope). When present, `meta.schemaVersion` must be `"1.0"`, `"1.1"`, `"1.2"`, `"1.3"`, `"1.4"`, `"1.5"`, `"1.6"`, `"1.7"`, `"1.8"`, `"1.9"`, `"2.0"`, `"2.1"`, `"2.2"`, or `"2.3"`. Bare learner imports remain version-agnostic; supported tokens and feature floors apply to versioned envelopes. `case_study` requires `"1.1"` or later. `visual` requires `"1.2"` or later. `highlight`, including a highlight embedded in a case study, requires `"1.3"`. Standalone `bowtie` requires `"1.4"`. `rationale.visuals` (explanation visuals) requires `"1.5"`. Case-study unfolding metadata fields (`stageId`, `answerableAfterStageId`, stage `trigger`/`narrative`/`timeOffset`, and exhibit `type`) require `"1.6"`. Pacer-bearing `rhythm_strip` visuals require `"1.7"`. Case-study exhibit `structuredMeasurements` requires `"1.8"`. `io_trend` visuals require `"1.9"`. A censored panel value's `bound` and structured-measurement `population` require `"2.0"`. Exact typed baseline `answerableAfterStageId: {"kind":"baseline"}` requires `"2.1"`. A `chest_drain`, `equipment_setup`, `fundal_position` or any `rhythm_strip` with `lead`, `stOffsetMv` (including zero) or `tWave` requires `"2.2"`. A `clinical_scene`, a `burn_map` or `fetal_monitoring` with `picture: true`, or a `lab_trend` with `thresholdMgDl` requires `"2.3"`. Both picture floors cover standalone and embedded questions, their rationale figures, global case exhibits and stage exhibits. The learner importer rejects older versioned envelopes per affected question. Export takes the highest minimum required by the actual features, so pictures that require only 2.2 still export as 2.2. Bare arrays remain version-agnostic. To receive these items migrate only the destination envelope’s `meta.schemaVersion` before consolidation. No existing question needs conversion.

---

## Common fields (every Question, all types)

| field | type | required | notes |
|---|---|---|---|
| `id` | string | yes | unique within the bank; top-level bundled banks should be globally unique across each other because app state keys by `question.id`; uploaded imports regenerate collisions |
| `itemType` | enum | yes | `multiple_choice` \| `select_all` \| `ordered_response` \| `fill_in_blank` \| `matrix` \| `dropdown_cloze` \| `highlight` \| `bowtie` \| `case_study` |
| `category` | enum | yes | one of the 8 client-needs subcategories (below), or `"mixed"` only at `meta` level — a question is always one specific category |
| `topic` | string | yes | free text, e.g. `"heart failure"`; keep concise + reusable for coverage tallying |
| `difficulty` | enum | yes | `easy` \| `medium` \| `hard` |
| `ngnSkill` | enum | optional | `recognize_cues` \| `analyze_cues` \| `prioritize_hypotheses` \| `generate_solutions` \| `take_action` \| `evaluate_outcomes` |
| `stem` | `{ en, zh }` | yes | scenario / question text, both languages |
| `rationale` | object | yes | see below |
| `testTakingStrategy` | `{ en, zh }` | yes | short strategy note, both languages |
| `glossary` | `[ { termEn, termZh, defZh } ]` | yes | key terms in the item; may be empty `[]` but prefer 2–5 |
| `visual` | object | optional | schema `1.2`; placement is per visual kind; renders above the stem |

**`category` controlled vocabulary (use these exact strings):**
`Management of Care`, `Safety and Infection Prevention and Control`, `Health Promotion and Maintenance`, `Psychosocial Integrity`, `Basic Care and Comfort`, `Pharmacological and Parenteral Therapies`, `Reduction of Risk Potential`, `Physiological Adaptation`.

**`rationale` shape:**
```json
{
  "correct": { "en": "why the keyed answer(s) are correct", "zh": "..." },
  "byChoice": [
    { "refId": "A", "en": "why this choice is right/wrong", "zh": "..." }
  ],
  "visuals": [
    { "kind": "lab_trend", "...": "an existing visual kind, answer-revealed" }
  ]
}
```
`byChoice[].refId` points to the relevant per-type identifier:
- option types → `optionId`
- `matrix` → `rowId`
- `dropdown_cloze` → `dropdownId`
- `fill_in_blank` → `blankId`
- `highlight` → selectable `segmentId`
- `bowtie` → any token id across its three zones

`byChoice` is **required for option types** (one entry per option). For other types it's encouraged (one per row / dropdown / blank) but may be omitted if `rationale.correct` fully explains it.

`rationale.visuals` (schema `1.5`, optional) is an array of **1-6** explanation visuals shown after the answer is revealed. Omit the field for none; an empty array is invalid. See *Rationale explanation visuals* below.

All `{ en, zh }` pairs require both languages non-empty. `zh` is natural Simplified Chinese, not literal word-for-word.

### Rationale explanation visuals — schema `1.5`

`rationale.visuals` carries deterministic figures that **teach the explanation**, distinct from the load-bearing `question.visual` stimulus. They render after `rationale.correct`, before the per-choice block, only once the item is submitted.

- **Shape:** array of **1-6** entries, each an existing visual `kind` (same `QuestionVisual` union). No new kinds, no AI-generated or bespoke art. Empty array invalid; absence = none.
- **Answer-revealed, by design.** The necessity rule ("removing the visual must change the answer") and the caption-neutrality rule do **not** apply here; an explanation figure may annotate the finding, draw the threshold, or name the abnormality. Its validity test is instead: does it materially clarify the post-answer explanation? The reviewer assesses that as part of substantive review.
- **Validation:** structural only (exhibit mode). Placement restrictions (`allowedItemTypes`) and `selfCheck` arithmetic/answer-coupling gates are **not** run, so a rationale visual is permitted on any item type and is not required to be load-bearing. Each kind's structural `validate` still applies.
- **Not in v1:** per-`byChoice`/per-row/per-dropdown attachment; visuals inside `rationale.byChoice[]`.

---

## Optional visual stimulus — schema `1.2`

Visuals are deterministic data, not AI-generated medical images or external assets. A standalone question or case-study exhibit may carry an optional `visual` object. The app renders the visual locally as SVG from the stored parameters, with no raster assets, runtime API calls, or external files.

### Common Visual Rules

Apply the [Visual Question Workflow](AGENTS.md#visual-question-workflow), including the per-kind clinical and source checks below.

- **Optionality**: `question.visual` is optional overall, but if present it must exactly match one implemented kind.
- **Justification**: `meta.visual_justification` is **required** for visual items and must explain what the learner must read from the visual that the stem does not state.
- **Determinacy (Load-bearing)**: A visual item is only valid if the answer is only resolvable through the **combination** of stem + visual + answer choices. If removing the visual leaves the answer unchanged, the visual is decorative and the item is invalid.
- **Bilingual parity**: Learner-facing visual captions, titles, or labels that use bilingual fields should preserve English/Simplified Chinese parity.
- **Topic**: `question.topic` remains English-only.

### Visual kind taxonomy

Committed visual lanes (append-only). The per-kind sections below are canonical for current authoring; archived visual lane specs under `Archive/` are historical implementation context.

| `kind` | Description |
|---|---|
| `rhythm_strip` | ECG waveform with optional limb lead, ST offset or T/U morphology |
| `chest_drain` | Wet-suction drain with timed chamber observations |
| `equipment_setup` | IV, oxygen, urinary, feeding or tracheostomy equipment |
| `fundal_position` | Front view with midline, umbilicus and centimeter scale |
| `clinical_scene` | Tray and star sheet, room airflow, ruler marks, cane steps, window or crib |
| `capnography` | End-tidal CO₂ capnogram |
| `vitals_trend` | Multi-vital time-series chart |
| `lab_trend` | Serial laboratory values (1–2 analytes, ≥3 timepoints) |
| `mar` | Medication Administration Record |
| `io_record` | Intake and output flowsheet with derived totals and net balance |
| `io_trend` | Serial intake/output trend with interval net and cumulative net balance |
| `medication_label` | Synthetic medication product label with structured strength |
| `device_screen` | PCA, infusion, or enteral pump settings display |
| `fetal_monitoring` | Synchronized fetal heart rate and uterine activity tracing |
| `burn_map` | Anterior/posterior whole-region burn diagram for Rule-of-Nines and Parkland arithmetic |
| `injection_site` | Schematic skin cross-section (epidermis→muscle) with a needle at a route-canonical angle/depth and optional typed vessel relation, for parenteral route or target-layer identification |

### Visual contract metadata

Some visual kinds require a question-level `meta` block that exists **for validation and audit only** — it must never be displayed to learners. This is distinct from the bank-envelope `meta` (schemaVersion, topic, etc.).

Supported visual `meta` keys include (requirements are kind-specific): `visual_justification`, `derived_values_keyed`, `expected_trend`, `expected_flags`, `expected_pattern`, `expected`, `reference_bands`, `collapse_test`, `crossover`, `keyed_cells`, `keyed_relationship`, `keyed_settings`, `source`, `tier`, `skill_signature`, `stem_disambiguators`, `order`, `weight_kg`, `round`, and `shift_hours`.

```jsonc
// Sibling of `visual`, at the QUESTION level. Audit-only. Never displayed.
{
  "visual": { "kind": "vitals_trend" /* or "lab_trend" */, "...": "..." },
  "meta": {
    "visual_justification": "REQUIRED, non-empty. Why the visual is load-bearing.",
    "source": "Clinical source for ranges/pattern (strictest tier).",
    "tier": "strictest",
    "skill_signature": "stable skill tag, e.g. 'vit:narrowing-pulse-pressure/shock'",
    "expected_trend": [
      { "series": "creatinine", "direction": "up", "window": [0, 72] }
    ],
    "expected_flags": [
      { "series": "potassium", "at": 48, "flag": "H" }
    ],
    // Trend-style visuals may use a list of derived series names.
    "derived_values_keyed": ["map"],
    "reference_bands": "adult",
    "stem_disambiguators": ["acute kidney injury"]
  }
}
```

For arithmetic visual lanes (`io_record`, `io_trend`, `medication_label`, `device_screen`, and `burn_map`), `derived_values_keyed` is instead an object that maps each derivation key to its computed number or exact numeric array:

```json
{
  "meta": {
    "derived_values_keyed": {
      "tbsa_pct": 36,
      "parkland_total_ml": 10080
    }
  }
}
```

The kind-specific `selfCheck` invoked by runtime bank validation recomputes declared arithmetic values. A mismatch is a validation failure, not a reviewer preference note.

- `series` — the kind-specific series identifier (`analyte` key for `lab_trend`, `vital` key for `vitals_trend`).
- `direction` — `"up"` | `"down"` | `"stable"`. `"stable"` passes when `|valEnd − valStart| ≤ stableEps × (refBand.high − refBand.low)` (default 10% per analyte) and therefore requires an active verified reference band.
- `expected_flags` — `H`/`L` assertions verified against the registry reference band for the declared `population`; authoring a flag without an active verified band fails closed.
- `window` — `[t0, t1]` values matched by equality against `time.values`; must span more than one timepoint.
- `at` — single timepoint for flag assertions, matched by equality against `time.values`.

These fields give validators, `selfCheck`, and auditors a shared contract to verify the rendered artifact matches intent. `selfCheck` reads `question.meta.expected_trend` and `question.meta.expected_flags` (snake_case, arrays, under `meta`).

### selfCheck responsibilities

`selfCheck` (when implemented for a kind) is responsible for:

- Verifying rendered artifact matches source data (no silent data/render divergence)
- Verifying derived values (e.g. MAP = Math.round(DBP + (SBP − DBP) / 3))
- Verifying `expected_trend` entries in `question.meta` accurately reflect the data array
- Verifying `expected_flags` entries (H/L) recomputed from the registry band match declared values
- Verifying pattern assertions where applicable (e.g. capnography plateau/phase assertions)
- Verifying necessity assertions (`visual_justification` present; at least one keyed cue declared)

A question-level `selfCheck` error fails validation and skips that item on import. Exhibits and rationale figures receive structural checks without the question-level comparison.

Default supported locations:
- Top-level or embedded `multiple_choice`, `select_all`, and `matrix` questions.
- `case_study.caseStudy.exhibits[]` and `caseStudy.stages[].exhibits[]`.

Some visual kinds opt into additional top-level or embedded placements:
- `rhythm_strip`: `ordered_response`, `dropdown_cloze`.
- `lab_trend`: `ordered_response`, `dropdown_cloze`, `fill_in_blank`.
- Arithmetic kinds, including `io_record`, `medication_label`, `device_screen`, and `burn_map`: `fill_in_blank`.

Unsupported unless a kind explicitly opts in:
- `ordered_response`, `fill_in_blank`, `dropdown_cloze`, and the `case_study` parent object itself.

Placement is per-kind; the set above is the global default.

### Visual framework (kind-agnostic)

Every visual `kind` is a self-contained module under `src/visuals/kinds/<kind>.ts` registered in a shared registry. The kind-agnostic files — `src/App.tsx` (renders through one `VisualStimulus` dispatcher), `src/schema.ts` (validates through the registry), `scripts/validate-bank.ts`, and `scripts/coverage-report.ts` — iterate the registry and never special-case a kind. A kind module exposes a contract:

- `validate(spec) → VisualError[]` — structural + range validation of the spec **alone**; this is what the per-kind "Validation rules" below enumerate.
- `selfCheck?(spec, question) → VisualError[]` — optional cross-consistency check of render-vs-answer. This includes arithmetic gates (I&O totals, label dose, Parkland volume), waveform phase gates (`fetal_monitoring`), and pacer cross-checks for `rhythm_strip` items that include a `pacer` object.
- `renderSvg(spec) → string` — pure, deterministic, XML-escaped SVG. No `Math.random` (seed the shared PRNG from `spec.seed ?? 0`), no `Date`/`performance`, no DOM, no network, no module-level mutable state. Route all coordinate numbers through the shared fixed-decimal formatter so float formatting can't drift; XML-escape any free text (only `caption` today).
- `picture?(spec)` supplies neutral names, spoken observations and an optional storyboard to the shared picture viewer. The same viewer serves the Preview Lab, study and review.
- `schemaVersionFor?(spec)` can declare a feature-specific version. Static `requiredSchemaVersion?` / `allowedItemTypes?` — default to `"1.2"` and the global placement set above; a kind overrides only if it differs.
- `fixtures` — colocated valid + invalid examples the generic conformance harness runs automatically.

The compile-time spec union (`QuestionVisual`) is assembled in one barrel (`src/visuals/types.ts`) with **append-only** single-line additions; that union line is the only shared compile-time touch-point.

### Adding a new visual kind (checklist)

1. Create `src/visuals/kinds/<kind>.ts`: declare `interface <Kind>Visual { kind: "<kind>"; ... }`, implement `validate` / `renderSvg` / optional `selfCheck`, define `fixtures`, and call `registerVisual(<kind>Module)`.
2. Reuse `src/visuals/primitives/` (`prng`, `graphPaper`, `escapeXml`, and later `chart`/`table`) — do not re-implement scaling or PRNG.
3. Add `| <Kind>Visual` to the union in `src/visuals/types.ts` (append-only).
4. Add `import "./<kind>";` to `src/visuals/kinds/index.ts` (append-only registration barrel).
5. Declare the allowed keys in `src/allowedKeys.ts`. Add a per-kind subsection here (params, vocab, validation rules, caption rule).
6. Run `npm run test-visuals` + `npm run validate-bank -- banks/*.json` + `npm run coverage-report` + `npm run build`.
7. Separately, generate questions via the kind's content lane and follow the [Visual Question Workflow](AGENTS.md#visual-question-workflow).

If a step requires editing `App.tsx`, `schema.ts`, `validate-bank.ts`, or `coverage-report.ts`, the framework was under-generalized — fix the framework, not the kind.

### Kind: `rhythm_strip`

```json
{
  "visual": {
    "kind": "rhythm_strip",
    "rhythm": "sinus",
    "rateBpm": 75,
    "durationSec": 6,
    "seed": 42,
    "calibrationPulse": true,
    "prSec": 0.16,
    "qrsSec": 0.08,
    "qtSec": 0.36,
    "pacer": {
      "mode": "ventricular",
      "setRateBpm": 60,
      "captureLatencySec": 0.08,
      "spikeTimesSec": [1, 2, 3, 4, 5],
      "capturedSpikeTimesSec": [1, 2, 3, 4, 5],
      "finding": "capture"
    },
    "caption": { "en": "Lead II rhythm strip" }
  }
}
```

`rhythm` controlled vocabulary:
`sinus`, `sinus_brady`, `sinus_tach`, `afib`, `aflutter`, `svt`, `avb_1`, `avb_2_mobitz1`, `avb_2_mobitz2`, `avb_3`, `pvc`, `vtach`, `vfib`, `asystole`.

Unlike the global visual default, `rhythm_strip` is also allowed on `ordered_response` and `dropdown_cloze` (as of 2026-07-01).

Validation rules:
- `kind` must be `"rhythm_strip"`.
- `rateBpm` is required. It must be 20–300, except `vfib` and `asystole` may use 0–300 because the renderer treats rate as nominal for those rhythms.
- `durationSec`, if present, must be 3–12. Default is 6.
- `seed`, if present, must be a non-negative integer. Default is 0.
- `calibrationPulse`, if present, must be boolean. Default is true.
- `atrialRateBpm`, if present, must be 20–400.
- `conductionRatio`, if present, must be an integer from 1–8.
- `prSec`, if present, must be 0.06–0.40 seconds.
- `qrsSec`, if present, must be 0.04–0.24 seconds.
- `qtSec`, if present, must be 0.16–0.70 seconds.
- `ectopicCount`, if present, is valid only with `rhythm: "pvc"` and must be an integer from 1–3. Default is 1. Each PVC replaces one sinus slot, fires at 60% of the sinus R-R interval after the preceding sinus beat, has a wide (0.16 s) QRS with a discordant T wave, and is followed by a full compensatory pause; the underlying sinus beats keep a narrow QRS (`qrsSec` applies to them and must be at most 0.10 s on a `pvc` strip). PVCs are isolated (never adjacent). A `pvc` strip's `rateBpm` must be at most 120 (above it the PVC T wave collides with the next sinus beat), and a `pvc` strip cannot carry a `pacer`.
- `pacer`, if present, renders ventricular pacing spikes and optional captured paced complexes. Phase 1 supports only `mode: "ventricular"`.
- `pacer.setRateBpm` is required and must be 20–300.
- `pacer.captureLatencySec`, if present, must be 0.03–0.20 seconds. Default is 0.08.
- `pacer.spikeTimesSec` is required when `pacer` is present, must be non-empty, unique, and each entry must fall within `[0, durationSec]`.
- `pacer.capturedSpikeTimesSec` is required when `pacer` is present, must be unique, and every entry must also appear in `spikeTimesSec`. Each captured spike must leave room for the generated captured QRS before the strip end.
- `pacer.finding` must be one of `capture`, `failure_to_capture`, `failure_to_sense`, or `failure_to_pace`.
- `caption.en`, if caption is present, is required. `caption.zh` is optional but must be non-empty if present.
- For `pvc` strips, the kind validator (so every carrier: question visual, rationale visual, case and stage exhibit) verifies that the strip renders `ectopicCount` isolated PVCs, that each is premature and followed by a full compensatory pause, and, sampled from the drawn trace, that each PVC T wave is visibly negative, the next sinus P wave stays visible and the preceding sinus T wave is not swallowed. When the even-spread placement comes up short, the renderer falls back to the nearest feasible non-adjacent placement, so a count is rejected only when no isolated placement fits. Legacy rhythm strips without a pacer or schema 2.2 fields have no question-level comparison. Pacer-bearing `rhythm_strip` visuals require bank schema `1.7`. For pacer strips, `selfCheck` requires `meta.visual_justification` and `meta.expected.pacerFinding`, verifies the expected finding matches `pacer.finding`, checks capture/failure-to-capture array consistency, verifies failure-to-pace gaps against the intrinsic rhythm, and verifies failure-to-sense spikes against intrinsic QRS/T windows.

The `caption` must never reveal the answer. For example, do not caption a strip `"Atrial fibrillation"` on an item asking the learner to identify atrial fibrillation.

**Schema 2.2.** `lead` labels I, II or III. With a label alone, the legacy waveform
is unchanged. Optional `stOffsetMv` is finite, −0.2 to +0.2 mV, measured at the
J point against the TP baseline. Zero gives a level comparison. Alternatively set
`tWave` to `flat_with_u` or `peaked` at 60–90 bpm. Do not combine the two shape fields.
Both paths require unpaced `sinus`, QRS ≤ 0.10 s, PR ≥ 0.12 s and QT ≥ QRS + 0.20 s.
R–R must cover PR + QT + 0.04 s, plus another 0.18 s for the separate U wave.
These are drawing limits. A single lead cannot establish an infarction or an electrolyte level.

For a question using any new field, `meta.expected` includes `rhythm`, `rateBpm` and the
exact new fields present on the strip. Keep `pacerFinding` on labeled pacer strips.
The pacer checks above still apply. Omit all new fields for byte-identical legacy output.

### Drawn pictures — schema `2.2`

Each of the next three kinds uses the default placements. For a question, supply
`meta.visual_justification` and independently declare the pictured state in
`meta.expected` with every field below except `kind` and `caption`. The renderer reads
the visual only. The comparison rejects missing, extra or different state fields.
An optional `caption` requires nonempty `en` and, if supplied, nonempty `zh`.
Label parts and units only. Keep interpretations out of captions and spoken text.
A reviewer should swap the picture, keep the question wording fixed and verify that
the answer changes. These value limits describe drawable ranges.

### Kind: `chest_drain`

- `drainageMl` is 0–500 in 50 mL steps. `waterSealCm` is a whole 1–3 and `suctionControlCm` a whole 5–25.
- `suctionOn` is boolean. `waterSealBehavior` is `still`, `tidaling`, `intermittent_bubbling` or `continuous_bubbling`. Use `tidaling` only off suction in this model.
- The 0–4 s storyboard samples the same paths and water levels as playback. With suction on it includes both moving wells. Identify the chamber without labeling the finding.

### Kind: `equipment_setup`

Choose one `equipment` and only its fields. Both normal and misplaced configurations must render.

| Equipment | Required state |
|---|---|
| `iv_piggyback` | `connection: "upper_y_below_check_valve"`, `secondaryHeight` of `higher`, `level` or `lower`, and `primaryClamp` and `secondaryClamp` each `open` or `closed`. Specify single-channel height-dependent flow in the scenario. |
| `non_rebreather` | `flowLpm` is a whole 0–15, measured at the float center. `reservoir` is `full` or `nearly_collapsed`. |
| `urinary_drainage` | `bagPosition` is `frame_below_bladder` or `rail_above_bladder`. |
| `tube_feeding` | `feedingRunning: true` with a whole `headAngleDeg` of 0–45. |
| `speaking_valve` | `cuff` is `inflated` or `deflated`. The attached one-way valve is fixed. The cuff determines the pilot balloon. |

Captions must leave bag height, clamps, flow, angle and cuff state for the learner to read.

### Kind: `fundal_position`

`heightCm` is an integer from −4 to +4 relative to the umbilicus. Positive is above.
`position` is `left`, `midline` or `right` from the client’s perspective. Use the picture
for height or displacement, and give firmness in the text. A caption must leave the
position and height unstated.

### Kind: `clinical_scene`

Schema `2.3`, default placements. Use exactly one listed scene, its fields, `kind` and optionally
a neutral bilingual `caption`. The renderer supplies the geometry. Author coordinates, markup
and fields from other scenes are invalid. Artwork and scale are identical across languages.
Only room airflow animates. Paused and reduced-motion views show the same three tracers
at 0, 1 and 2 seconds in each room. A swap must change the answer with the prompt held fixed.

| `scene` | Required fields and drawing limits |
|---|---|
| `meal_tray` | `untouchedSide` is `left` or `right` from the patient's seat. It governs both food and pen strokes. `plate` is `blue` or `ivory`. |
| `room_airflow` | `roomA` and `roomB` are independently `in` or `out` relative to the room. Direction alone cannot certify a room. |
| `skin_test` | Whole millimeter positions `0 < markStartMm < markEndMm ≤ 30` and a separate whole `rednessMm` width of 2–26. The stem identifies the palpated edges. Measure only the distance between marks. |
| `cane_steps` | `caneHand` and `firstFoot` are each `left` or `right`. The cane advances first. The stem supplies the individualized plan and the weaker leg. |
| `window_view` | `today` is `straight` or `curved`. `sky` is `sun` or `cloud` in both views. The comparison illustrates a report from one eye. |
| `crib` | `shrimp` is `crib` or `shelf`. The other objects and all marker numbers are fixed. |

For all four schema 2.3 picture paths, declare `meta.visual_justification` and independently
record every visual field except `kind` and `caption` in `meta.expected`, including any opt-in
field. Mismatched or extra fields fail. Nested objects compare by key and arrays by value
in order. Retain the existing kind’s arithmetic, pattern or trend checks as applicable.
Spoken observations must give the same evidence without classifying it. Captions and
visible labels cannot disclose an interpretation or action. Rationale and exhibit figures
retain the structural-only checks described above.

### Kind: `capnography`

```json
{
  "visual": {
    "kind": "capnography",
    "pattern": "shark_fin",
    "etco2": 45,
    "respiratoryRate": 20,
    "durationSec": 15,
    "severity": 0.8,
    "caption": { "en": "Capnogram" }
  }
}
```

`pattern` controlled vocabulary:
`normal`, `shark_fin`, `flat`, `rosc`, `rebreathing`.

Validation rules:
- `kind` must be `"capnography"`.
- `pattern` must be one of the 5 allowed patterns.
- `etco2` is required, must be 0–150. If `pattern` is `flat`, must be exactly 0.
- `respiratoryRate` is required, must be 4–60.
- `durationSec`, if present, must be 5–60. Default is 15.
- `severity` is required for `shark_fin`, strictly `0 < severity <= 1`, and disallowed for other patterns.
- `baselineEtco2` is required for `rebreathing`, strictly `0 < baselineEtco2 < etco2`, and disallowed for other patterns.
- `rosc` object is required for `rosc` (with `lowEtco2`, `highEtco2`, `stepAtSec` properties), and disallowed for other patterns.
- `caption.en`, if caption is present, is required. `caption.zh` is optional but must be non-empty if present.

### Kind: `vitals_trend`

```json
{
  "visual": {
    "kind": "vitals_trend",
    "time": { "unit": "hr", "values": [0, 4, 8] },
    "population": "adult",
    "series": [
      { "vital": "hr", "values": [85, 100, 120] },
      { "vital": "map", "values": [90, 75, 60] }
    ],
    "caption": { "en": "Vital signs flow sheet over 8 hours" }
  }
}
```

`VitalKey` controlled vocabulary: `hr`, `sbp`, `dbp`, `map`, `rr`, `spo2`, `temp`.

Validation rules:
- `kind` must be `"vitals_trend"`.
- `time.values` (preferred) or deprecated `timepointsHr` must be a strictly increasing array of finite numbers.
- `time.unit`, if `time` is used, must be `"hr"` or `"min"`.
- `population`, if present, must be `"adult"`, `"peds_child"`, or `"peds_infant"`. Default `"adult"`.
- `series` is required, must contain at least one series. No duplicate `vital` keys allowed.
- Each `series.values` array must have the exact same length as the time array.
- Values must be within sensible physiologic ranges per vital.
- If `map`, `sbp`, and `dbp` are all provided, `map` must satisfy `dbp <= map <= sbp` across all points.
- `tempUnit`, if present, must be `"C"` or `"F"`.
- `selfCheck` verifies that provided `map` values exactly match the computed `MAP = Math.round(DBP + (SBP - DBP) / 3)`.
- `selfCheck` reads `question.meta.expected_trend` (snake_case array) and verifies each entry's direction holds over its declared window.
- `caption.en`, if caption is present, is required. `caption.zh` is optional but must be non-empty if present.

Learners see one stacked panel per vital family, in this order: HR, BP (SBP, DBP and MAP), RR, SpO₂, temperature. Only families present in the record are drawn. Each panel has one axis titled with the vital and its unit, and all panels share the time axis. Axis windows are fixed: HR 40–160 bpm, BP 40–200 mmHg, RR 0–40 /min, SpO₂ 80–100 %, temperature 35–41 °C or 95–106 °F. A window widens in whole steps to hold a value or reference band outside it and never narrows to fit the data. An eligible one-series adult record keeps its reference band. Hover, focus or tap shows exact values for a time, panel titles emphasize a family (the BP title covers SBP, DBP and MAP together, and its legend entries emphasize them separately), each printed time is centered on its own column, and crowded time labels move to a second row or are left out while their points and table columns stay, and a visible semantic table lists every value. The former single-axis chart is available only for comparison in Preview Lab, with `?dev=1&vitals=epic`. The unit-pure panels-plus-flowsheet renderer remains an internal parity surface. Presentation never changes the authored `vitals_trend` schema shape.

### Kind: `lab_trend`

Renders serial laboratory values for 1–2 analytes across ≥3 timepoints. One-series records retain the fitted numeric chart and eligible reference band. Two-series learner-facing records use a shared percent-change-from-baseline graph plus a visible semantic exact-value table; a valid zero-baseline record falls back to the legacy dual-axis graph while retaining the table. This routing is presentation-only and does not change the authored payload, validator, or `selfCheck` contract. Load-bearing use still requires the answer to turn on the *trajectory over time*, not a single snapshot value. Items that can be answered from a single final value are invalid.

With `thresholdMgDl` (schema `2.3`), plot one glucose series in mg/dL over minutes,
with `showReferenceBand: false`. Use a whole threshold within the analyte’s plotting bounds.
The viewer adds a labeled dashed protocol line, round vertical-axis ticks and equally spaced
time divisions. Each reading retains its own time. The line is separate from the reference
interval. Keep the task about the path across the threshold and declare the exact picture
state as for `clinical_scene`. Omit the field to retain the original chart and viewer.

Unlike the global visual default, `lab_trend` is also allowed on `ordered_response`, `dropdown_cloze`, and `fill_in_blank`.

```json
{
  "visual": {
    "kind": "lab_trend",
    "time": { "unit": "hr", "values": [0, 24, 48, 72] },
    "population": "adult",
    "series": [
      { "analyte": "creatinine", "values": [1.1, 1.8, 2.6, 3.5] }
    ],
    "caption": { "en": "Serum creatinine trend", "zh": "血肌酐变化趋势" }
  },
  "meta": {
    "visual_justification": "Rising creatinine trajectory is required to identify AKI progression vs. isolated acute elevation.",
    "source": "KDIGO AKI Guidelines 2012",
    "tier": "strictest",
    "skill_signature": "lab:rising-creatinine/aki-worsening",
    "expected_trend": [
      { "series": "creatinine", "direction": "up", "window": [0, 72] }
    ],
    "expected_flags": [
      { "series": "creatinine", "at": 72, "flag": "H" }
    ],
    "derived_values_keyed": [],
    "reference_bands": "adult",
    "stem_disambiguators": ["acute kidney injury", "rising creatinine"]
  }
}
```

`LabAnalyteKey` controlled vocabulary:
`sodium`, `potassium`, `chloride`, `bicarbonate`, `anion_gap`, `bun`, `creatinine`, `glucose`, `calcium`, `ionized_calcium`, `magnesium`, `phosphate`, `lactate`, `troponin_t`, `bnp`, `wbc`, `hemoglobin`, `hematocrit`, `platelets`, `inr`, `ptt`, `ph`, `paco2`, `pao2`, `hco3_abg`, `ast`, `alt`, `total_bilirubin`, `ammonia`.

Validation rules:
- `kind` must be `"lab_trend"`.
- `time` is required. `time.unit` must be `"hr"`, `"min"`, or `"day"`. `time.values` must be a strictly increasing array of finite numbers with length ≥ 3.
- `population`, if present, must be `"adult"`, `"peds_child"`, or `"peds_infant"`. Default `"adult"`. The current registry carries verified adult bands only. Pediatric populations are trajectory-only: every series must set `showReferenceBand: false`, or validation emits `reference_band_unavailable`.
- `series` must have 1–2 entries. No duplicate `analyte` keys.
- Each `analyte` must be in the `LabAnalyteKey` vocabulary above.
- Each `series.values` length must equal `time.values` length.
- Each value must be a finite number within the analyte's absolute physiologic sanity bounds (wide; these are not the reference band).
- `series.unit`, if given, must be one of the recognized units for that analyte (canonical or accepted alternate).
- `series.showReferenceBand`, if given, must be boolean. It defaults to true only where the active population has a verified band; set it explicitly to false for pediatric trend-only use.
- `selfCheck` verifies render fidelity (plotted values equal `series.values`), flag correctness (`expected_flags` H/L recomputed from registry band for the active `population`), trend correctness (`expected_trend` direction over declared window, including `"stable"`), and necessity assertions (`visual_justification` present; at least one `expected_trend` or `expected_flags` entry; every window spans more than one timepoint). H/L and `"stable"` assertions fail closed when no verified band exists; `"up"`/`"down"` trajectory assertions remain valid without a band.
- `caption.en`, if caption is present, is required. `caption.zh` is optional but must be non-empty if present.

> **Reference-range status (verified 2026-07-19).** `ANALYTE_DEFS` carries sourced adult teaching bands and warning-only sanity envelopes; full provenance, assay caveats, and interval-selection rules are recorded in [`audit/lab-reference-range-verification-2026-07-19.md`](audit/lab-reference-range-verification-2026-07-19.md). Pediatric bands are intentionally absent because the current two pediatric population buckets cannot represent the cited age-, sex-, and assay-specific intervals safely.

The two-series exact-value table and timepoint readout are values-only. They display authored values with the authored unit when present, otherwise the analyte's canonical unit; they do not expose H/L badges, normal indicators, reference ranges, or range columns. Learner-visible range interpretation remains outside this presentation contract under active Decision 30.

### Kind: `mar`

Renders a nursing Medication Administration Record: medications (name, dose, route, frequency) against a time grid of administration events. Load-bearing only when the answer turns on a **relationship across the grid** — timing collision, held/missed dose, duplicate therapy across rows, or PRN given outside its interval. If the answer is "is this one drug appropriate for this diagnosis," no MAR is needed and the item is a text question.

`mar` is allowed on `multiple_choice`, `select_all`, and `matrix`; it does not support `fill_in_blank`. The dose is display-only text, with no arithmetic inputs. Single-cell items use `meta.keyed_cells` and cross-row or cross-time reasoning uses `meta.keyed_relationship`.

```json
{
  "visual": {
    "kind": "mar",
    "timeGrid": ["0600", "1200", "1800", "2400"],
    "medications": [
      {
        "name": "enoxaparin",
        "dose": "40 mg",
        "route": "SubQ",
        "frequency": "daily",
        "administrations": [
          { "time": "0600", "status": "given" },
          { "time": "1800", "status": "held" }
        ],
        "isHighAlert": true
      }
    ],
    "caption": { "en": "Medication Administration Record", "zh": "药物给药记录" }
  },
  "meta": {
    "visual_justification": "Held dose at 1800 is the load-bearing cue; its timing relative to labs is required to identify the clinical danger.",
    "tier": "strictest",
    "source": "...",
    "skill_signature": "mar:held-dose/anticoagulant-withhold",
    "stem_disambiguators": ["anticoagulant", "enoxaparin"],
    "keyed_cells": [
      { "medication": "enoxaparin", "time": "1800", "reason": "held_dose" }
    ],
    "keyed_relationship": null
  }
}
```

`MarRoute` vocabulary: `PO`, `IV`, `IVPB`, `IM`, `SubQ`, `SL`, `PR`, `topical`, `inhaled`, `ophthalmic`, `NG`.

`MarStatus` vocabulary and rendered glyphs (always English; stem carries Chinese context):

| Status | Glyph | `emphasis` |
|---|---|---|
| `given` | ✓ | — |
| `held` | H | flag (yellow) |
| `due` | — | — |
| `missed` | × | flag (yellow) |
| `late` | L | flag (yellow) |
| `not_given` | NG | — |

Empty slots (no administration entry for that time) render as a blank cell.

Validation rules:
- `kind` must be `"mar"`.
- `timeGrid` must be a non-empty array of non-empty, unique strings.
- `medications` must have ≥1 entry. Medication `name` values must be unique across rows.
- Each medication: non-empty `name`, `dose`, `frequency`; `route` in `MarRoute`; `administrations` as an array.
- Each administration: `time` must be in `timeGrid`; `status` in `MarStatus`. No duplicate `(medication, time)` pair.
- `isHighAlert`, if present, must be boolean.
- `caption.en` required when `caption` is present. `caption.zh` optional but non-empty if present.
- **Caption rule:** caption must never reveal the answer (e.g., do not caption "Duplicate anticoagulant therapy" on an item asking the learner to identify the duplication).
- `selfCheck` verifies: `visual_justification` present and non-empty; at least one `keyed_cells` entry or a non-null `keyed_relationship`; every `keyed_cells` entry resolves to an actual `(medication, time)` administration present in the spec.
- **STRICTEST tier.** `selfCheck` enforces structure and necessity only. The independent content reviewer must verify that drug/dose/route/frequency are clinically valid and that nothing other than the keyed element is accidentally unsafe.

**Renderer behavior (as of 2026-07-21):** The authoring shape is unchanged. Medication name, dose, and frequency wrap deterministically using a code-point width estimate and whitespace/hyphen break opportunities; rows expand to accommodate the tallest wrapped column (route and status cells remain single-line). Every cell is paint-contained inside a nested SVG viewport (`overflow="hidden"`), so no text can cross a column divider or row boundary. The canvas is 600 SVG units wide for up to five time slots; grids with six or more slots grow the canvas rather than compressing columns. On viewports narrower than the canvas, the visual scrolls horizontally at a readable scale instead of shrinking. No author-supplied layout or line-break fields exist.

### Kind: `io_record`

Renders a nursing intake and output flowsheet. The visual is load-bearing only when the learner must compute an intake total, output total, or net balance from the individual entries. Totals are never stored in the visual spec; the renderer and `selfCheck` derive them independently.

Unlike the global visual default, `io_record` is allowed on `multiple_choice`, `select_all`, `matrix`, and `fill_in_blank`.

```json
{
  "visual": {
    "kind": "io_record",
    "periodLabel": { "en": "0700-1500 shift", "zh": "0700-1500 班次" },
    "intake": [
      { "label": "PO water", "volumeMl": 480 },
      { "label": "0.9% NaCl IV", "volumeMl": 1000 },
      { "label": "IV piggyback antibiotic", "volumeMl": 100 }
    ],
    "output": [
      { "label": "Foley urine", "volumeMl": 600 },
      { "label": "Emesis", "volumeMl": 150 }
    ],
    "caption": { "en": "Intake and output flowsheet", "zh": "出入量记录单" }
  },
  "meta": {
    "visual_justification": "The learner must derive the net balance from the charted entries.",
    "tier": "standard",
    "source": "...",
    "skill_signature": "io_record:net-balance/positive-overload",
    "stem_disambiguators": ["intake and output", "net balance"],
    "derived_values_keyed": {
      "intake_total_ml": 1580,
      "output_total_ml": 750,
      "net_balance_ml": 830
    }
  }
}
```

Validation rules:
- `kind` must be `"io_record"`.
- `intake` and `output` must be arrays, with at least one entry across both arrays.
- Every entry requires a non-empty `label`.
- Every `volumeMl` must be a finite positive integer no greater than 10,000 mL. This maximum is a misplaced-digit sanity bound, not a clinical threshold.
- `periodLabel.en` and `caption.en` are required when their objects are present. Their optional `zh` values must be non-empty when present.
- `selfCheck` requires `visual_justification` and at least one declared value in `derived_values_keyed`.
- Supported keyed values are `intake_total_ml`, `output_total_ml`, and signed `net_balance_ml`. Each declared value must exactly equal the integer total recomputed from entries.
- **Caption rule:** `caption` and `periodLabel` must not reveal the answer or clinical interpretation.
- `showTotals` is an optional boolean, default `true`. By default the renderer prints derived "Intake total", "Output total" and "Net balance" rows. Set `"showTotals": false` whenever the item asks the learner to compute any of those values; otherwise the exhibit prints its own answer.
- The independent content reviewer must verify that deriving the value is genuinely required and that the rationale interprets it correctly.

### Kind: `io_trend`

Renders a serial intake/output trend: a diverging interval bar chart (intake above baseline, output below baseline), optional cumulative-net overlay, and a derived table of intake, output, interval net, and cumulative net. The visual is load-bearing only when the learner must compare time-binned values, derive net balance by interval, or identify a cumulative-net trend/crossover that is not restated in the stem.

Unlike `io_record`, `io_trend` is allowed only on `multiple_choice`, `select_all`, and `matrix`. It does **not** opt into `fill_in_blank`.

`io_trend` requires bank schema `1.9`.

```json
{
  "visual": {
    "kind": "io_trend",
    "time": { "unit": "hr", "values": [4, 8, 12, 16] },
    "binLabels": [
      { "en": "0400", "zh": "0400" },
      { "en": "0800", "zh": "0800" },
      { "en": "1200", "zh": "1200" },
      { "en": "1600", "zh": "1600" }
    ],
    "intervals": [
      { "intakeMl": 300, "outputMl": 150 },
      { "intakeMl": 250, "outputMl": 220 },
      { "intakeMl": 200, "outputMl": 400 },
      { "intakeMl": 200, "outputMl": 480 }
    ],
    "showCumulativeNet": true,
    "periodLabel": { "en": "Postoperative I/O trend", "zh": "术后出入量趋势" },
    "caption": { "en": "Intake and output trend across the shift", "zh": "班次内出入量趋势" }
  },
  "meta": {
    "visual_justification": "The learner must derive the interval and cumulative net balance from the trend.",
    "collapse_test": "Removing the visual removes the cumulative negative crossover.",
    "derived_values_keyed": {
      "net_by_interval_ml": [150, 30, -200, -280],
      "cumulative_net_ml": [150, 180, -20, -300],
      "final_cumulative_net_ml": -300
    },
    "expected_trend": [
      { "series": "output", "direction": "up", "window": [8, 16] }
    ],
    "crossover": {
      "series": "cumulative_net",
      "index": 2,
      "from": "positive",
      "to": "negative"
    },
    "skill_signature": "io_trend:cumulative-negative-crossover/post-op"
  }
}
```

Validation rules:
- `kind` must be `"io_trend"`.
- `time` must be an object with `unit: "hr" | "shift"` and strictly increasing finite numeric `values`; at least three timepoints are required.
- `intervals` must be an array with the same length as `time.values`. Each interval has non-negative integer `intakeMl` and `outputMl` values no greater than 10,000 mL. At least one interval volume must be non-zero.
- `binLabels` is an optional sibling of `time`, not a child of `time`. When present, it must match `time.values.length`; every label requires non-empty `en`, and optional `zh` must be non-empty.
- `showCumulativeNet`, if present, must be boolean.
- `periodLabel.en` and `caption.en` are required when their objects are present. Optional `zh` values must be non-empty when present.
- `selfCheck` returns `[]` for malformed non-structural inputs, but validates structurally present volumes before arithmetic.
- `selfCheck` requires `visual_justification`, `collapse_test`, and at least three intervals for trend/crossover assertions.
- Supported keyed values are `net_by_interval_ml`, `cumulative_net_ml`, and `final_cumulative_net_ml`. Arrays must match interval length and exact computed values.
- `expected_trend[].series` supports `"intake"`, `"output"`, `"net"`, and `"cumulative_net"` with `"up"` or `"down"` over a two-point `window` resolved against `time.values`.
- Optional `crossover` asserts an adjacent sign transition for one supported series. `index` is the target interval index (`1..n-1`) whose previous value has sign `from` and current value has sign `to`; zero counts as neither sign.
- **Caption rule:** `caption`, `periodLabel`, and visible labels must not reveal a clinical verdict, the keyed answer, or an interpretation such as "worsening."
- The independent content reviewer must verify that the trend/crossover is genuinely needed and that the stem does not restate the computed values.

### Kind: `medication_label`

Renders a synthetic medication product label for a vial, bag, premix, tablet, or capsule. The visual is load-bearing only when the product strength appears solely on the label and the learner must combine it with an order in the stem to compute a concentration, volume, quantity, or rate.

Unlike the global visual default, `medication_label` is allowed on `multiple_choice`, `select_all`, `matrix`, and `fill_in_blank`.

```json
{
  "visual": {
    "kind": "medication_label",
    "drugName": "Heparin Sodium",
    "amount": 25000,
    "amountUnit": "units",
    "perQty": 250,
    "perUnit": "mL",
    "showDerivedConcentration": false,
    "fields": [
      { "label": "Diluent", "value": "D5W" }
    ],
    "caption": { "en": "Heparin premix label", "zh": "肝素预混液标签" }
  },
  "meta": {
    "visual_justification": "The learner must read the product strength from the label to compute the infusion rate.",
    "tier": "strictest",
    "source": "...",
    "skill_signature": "medlbl:concentration-to-rate/heparin-infusion",
    "stem_disambiguators": ["heparin", "units per hour"],
    "order": {
      "kind": "dose_rate",
      "value": 1000,
      "unit": "units",
      "round": 0
    },
    "derived_values_keyed": {
      "rate_ml_per_hr": 10
    }
  }
}
```

Controlled vocabularies:
- `amountUnit`: `mg`, `mcg`, `g`, `units`, `mEq`, `mmol`
- `perUnit`: `mL`, `tablet`, `capsule`
- `meta.order.kind`: `dose`, `dose_rate`, or `none` when only `concentration_per_ml` is keyed
- `meta.order.round`: `0`, `1`, or `2`; defaults to `1`

Validation and arithmetic rules:
- `kind` must be `"medication_label"`.
- `drugName` must be a non-empty string.
- `amount` and `perQty` must be finite positive numbers. Sanity maxima are 1,000,000 and 5,000 respectively; these catch misplaced digits and are not clinical thresholds.
- `showDerivedConcentration`, if present, must be boolean and may be true only when `perUnit` is `"mL"`.
- Every optional ancillary `fields` entry requires non-empty `label` and `value` strings. Ancillary fields are display-only and must never be load-bearing.
- `caption.en` is required when `caption` is present. Optional `caption.zh` must be non-empty.
- `selfCheck` requires `visual_justification` and at least one recognized `derived_values_keyed` value.
- Supported keyed values are `concentration_per_ml`, `volume_to_administer_ml`, `quantity_to_administer_tablets`, `quantity_to_administer_capsules`, and `rate_ml_per_hr`.
- All dose, quantity, and rate derivations require `meta.order.unit === visual.amountUnit`. Cross-unit conversion, weight-based dosing, and free-text dose parsing are out of scope.
- `selfCheck` recomputes each declared value from `amount / perQty`, rounds to the declared precision, and requires exact equality.
- `showDerivedConcentration` must be false when the item keys on `concentration_per_ml`, because displaying that row would reveal the answer.
- **Caption rule:** captions and ancillary fields must not reveal the answer or clinical interpretation.
- **STRICTEST tier.** The independent content reviewer must source-check the product strength, verify the order is clinically plausible, confirm the strength is not restated in the stem, and ensure nothing else on the item is accidentally unsafe.

### Kind: `device_screen`

Renders a PCA, infusion, or enteral pump settings display, not a picture of the device. The visual is load-bearing only when the learner must read a keyed setting from the screen or compute a value from settings that are not restated in the stem.

Unlike the global visual default, `device_screen` is allowed on `multiple_choice`, `select_all`, `matrix`, and `fill_in_blank`.

```json
{
  "visual": {
    "kind": "device_screen",
    "device": "pca",
    "title": { "en": "PCA Pump - morphine", "zh": "PCA 泵 - 吗啡" },
    "settings": [
      { "key": "drug", "text": "morphine" },
      { "key": "concentration", "text": "1 mg/mL" },
      { "key": "mode", "text": "PCA+basal" },
      { "key": "demand_dose", "value": 1, "unit": "mg" },
      { "key": "lockout_min", "value": 8, "unit": "min" },
      { "key": "basal_rate", "value": 1, "unit": "mg/hr", "flag": true }
    ],
    "caption": { "en": "PCA pump settings", "zh": "PCA 泵设置" }
  },
  "meta": {
    "visual_justification": "The learner must identify the basal infusion from the pump screen.",
    "tier": "strictest",
    "source": "...",
    "skill_signature": "device:pca-basal-opioid-naive",
    "stem_disambiguators": ["PCA", "opioid-naive"],
    "keyed_settings": [
      { "key": "basal_rate", "reason": "present_in_opioid_naive_pca" }
    ],
    "derived_values_keyed": {
      "max_dose_1h_mg": 8
    },
    "round": 0
  }
}
```

Controlled vocabularies:
- `device`: `pca`, `infusion`, `enteral`
- Text setting keys: `drug`, `concentration`, `mode`
- Numeric setting keys: `demand_dose`, `lockout_min`, `basal_rate`, `limit_1h`, `limit_4h`, `attempts`, `delivered`, `rate_ml_hr`, `vtbi_ml`, `volume_infused_ml`, `duration_min`

Validation and arithmetic rules:
- `kind` must be `"device_screen"` and `device` must use the controlled vocabulary.
- `settings` must be non-empty with no duplicate keys. Text keys require non-empty `text` and no numeric `value`; numeric keys require a finite value from 0 through 100,000.
- Optional `flag` values must be boolean. Flagging changes display emphasis only and does not assert that a setting is unsafe.
- `title.en` and `caption.en` are required when their objects are present. Optional `zh` values must be non-empty.
- `selfCheck` requires `visual_justification` and at least one cue in `keyed_settings` or recognized `derived_values_keyed`.
- Every `keyed_settings` entry must resolve to a setting present on the screen.
- Supported keyed derivations are `max_demands_1h`, `max_dose_1h_mg`, `delivered_dose_total_mg`, `infusion_volume_ml`, and `infusion_duration_min`.
- PCA hourly maxima derive from `lockout_min` and `demand_dose`; basal dose is included only when the displayed mode includes basal. Delivered-dose totals also require `meta.shift_hours` when basal is included.
- Infusion and enteral volume/duration derivations use only `rate_ml_hr`, `duration_min`, and `vtbi_ml`. Richer titration and free-water calculations are out of scope.
- `meta.round` may be `0`, `1`, or `2` and defaults to `0`. `selfCheck` recomputes each declared value, applies the shared deterministic rounding helper, and requires exact equality.
- **Caption/title rule:** captions, titles, and settings must not state a verdict or display a computed answer.
- **STRICTEST tier.** The independent content reviewer must source-check device and drug settings, confirm the keyed cue is not restated in the stem, and verify that nothing other than the intended keyed element is accidentally unsafe.

### Kind: `fetal_monitoring`

Renders a synchronized cardiotocograph with fetal heart rate (FHR) above uterine activity (UA) on one time axis. The visual is load-bearing only when the learner must infer variability, acceleration presence, or deceleration type from the tracing. The stem must not name the keyed pattern.

```json
{
  "visual": {
    "kind": "fetal_monitoring",
    "durationSec": 300,
    "baselineFhr": 135,
    "variability": "minimal",
    "seed": 17,
    "contractions": [
      { "peakSec": 90, "amplitudeMmHg": 50, "durationSec": 60 },
      { "peakSec": 210, "amplitudeMmHg": 50, "durationSec": 60 }
    ],
    "decelerations": [
      {
        "type": "late",
        "nadirSec": 110,
        "depthBpm": 30,
        "durationSec": 70,
        "contractionIndex": 0
      }
    ],
    "caption": { "en": "Fetal monitoring tracing", "zh": "胎儿监护图" }
  },
  "meta": {
    "visual_justification": "The learner must infer the deceleration phase and variability from the synchronized tracing.",
    "tier": "strictest",
    "source": "NICHD 2008 workshop definitions; AWHONN FHM Principles and Practices, 6th ed.",
    "skill_signature": "fhr:late-deceleration/minimal-variability",
    "stem_disambiguators": ["fetal heart rate", "contractions"],
    "expected_pattern": {
      "decelerations": ["late"],
      "variability": "minimal",
      "accelerations_present": false
    }
  }
}
```

Controlled vocabularies:
- `variability`: `absent`, `minimal`, `moderate`, `marked`
- `decelerations[].type`: `early`, `late`, `variable`, `prolonged`

Validation and phase rules:
- `baselineFhr` is required and must be finite from 50 through 220 bpm.
- `durationSec` defaults to 600 and must be 120–1200. `seed` defaults to 0 and must be a non-negative integer.
- Contraction `peakSec` must lie on the strip. Optional amplitude is 5–100 mmHg and duration is 20–180 seconds.
- Acceleration `peakSec` must lie on the strip; structural bounds are rise 1–60 bpm and duration 5–120 seconds. The v1 `selfCheck` gate models the ≥32-week definition: rise ≥15 bpm, duration ≥15 seconds, and abrupt onset-to-peak under 30 seconds. Pre-32-week 10-by-10 and prolonged accelerations are out of v1 scope because gestational age and asymmetric onset are not modeled.
- Deceleration `nadirSec` must lie on the strip; structural bounds are depth 1–120 bpm and duration 5–600 seconds.
- `early` and `late` require a valid `contractionIndex`. `variable` omits it because variable decelerations have no fixed contraction-phase relationship; this does not mean they cannot occur near contractions.
- Gradual onset means onset-to-nadir ≥30 seconds. Early nadir is approximately simultaneous with the contraction peak; late nadir occurs after the contraction peak. The renderer uses a 5-second early tolerance and a 10–90-second late offset to keep synthetic fixtures visually unambiguous; those offsets are renderer guardrails, not NICHD clinical thresholds.
- Variable decelerations require abrupt onset-to-nadir under 30 seconds, depth ≥15 bpm, total duration ≥15 seconds and <2 minutes.
- Prolonged decelerations require depth ≥15 bpm and duration ≥2 minutes and <10 minutes; ≥10 minutes is a baseline change.
- Variability peak-to-trough bands are: absent = undetectable, minimal = detectable through 5 bpm, moderate = 6–25 bpm, marked = >25 bpm. The renderer uses deterministic representative amplitudes of 0, 4, 14, and 32 bpm.
- **NICHD 2008 Verified Constants:**
  - **Baseline normal:** 110–160 bpm.
  - **Variability:** absent = undetectable, minimal = detectable but ≤5 bpm, moderate = 6–25 bpm, marked = >25 bpm.
  - **Accelerations (Term/≥32 week):** abrupt increase, ≥15 bpm above baseline for ≥15 seconds and <2 minutes. (For <32 weeks, 10×10 criteria apply; content must specify term/gestational age when using 15×15).
  - **Decelerations:** 
    - Early: gradual onset, nadir mirrors contraction peak.
    - Late: gradual onset, nadir after contraction peak.
    - Variable: abrupt onset, ≥15 bpm drop lasting ≥15 seconds and <2 minutes, not necessarily time-locked.
    - Prolonged: ≥15 bpm drop lasting ≥2 minutes but <10 minutes.
- **Oxygen/Management Rule:** Do not key routine oxygen administration for Category II/III fetal tracings unless maternal hypoxia is explicitly present. Avoid oxygen as a distractor if it creates ambiguity with older teaching. Prefer maternal repositioning, stopping oxytocin if infusing, IV fluid bolus, provider notification, and preparation for expedited birth if unresolved.
- `selfCheck` requires non-empty `visual_justification` and at least one supported cue in `meta.expected_pattern`.
- Declared deceleration types, variability, and acceleration presence must match the visual spec. Every deceleration must pass its morphology/phase rule; every acceleration must pass the v1 term morphology rule.
- **Caption rule:** captions and visible SVG text must remain neutral. Never print a variability category, deceleration type, phase arrow, or clinical verdict.
- **Content rules:**
  - The stem must not name the deceleration type if the learner is expected to identify it.
  - The item must require reading the phase relationship between FHR nadir and contraction peak.
  - Rationales must be position-agnostic and not rely on option order.
- **STRICTEST tier.** Definitions were checked against the 2008 NICHD workshop report and AWHONN's current statement. See `audit/visual-source-verification-2026-06-12.md`.
- Optional `picture: true` (schema `2.3`) uses the bilingual viewer, describes the event times without naming the pattern and checks the complete ordered events, including contraction indices, against `meta.expected`. The same channel functions supply both traces. Omit the field to retain the original rendering.
- New tracings use globally unique `fhr_*` IDs outside the owner-authorized picture batch. Follow the [Visual Question Workflow](AGENTS.md#visual-question-workflow).

### Kind: `burn_map`

Renders fixed anterior and posterior body schematics with whole burned regions shaded in solid translucent red. The visual is load-bearing only when the learner must identify the shaded regions and derive %TBSA or a Parkland value; the stem must not restate %TBSA.

Optional `picture: true` (schema `2.3`) uses the bilingual viewer, describes the shaded
regions in each projection from the viewer’s perspective and checks the exact region list
and other fields against `meta.expected` in addition to the arithmetic. The stem supplies
depth. Keep percentages and interpretations out of labels. Omit the field to retain the
original rendering.

Unlike the global visual default, `burn_map` is allowed on `multiple_choice`, `select_all`, `matrix`, and `fill_in_blank`.

```json
{
  "visual": {
    "kind": "burn_map",
    "population": "adult",
    "burns": ["trunk_anterior", "leg_l_anterior", "leg_r_anterior"],
    "caption": { "en": "Burn diagram", "zh": "烧伤示意图" }
  },
  "meta": {
    "visual_justification": "The learner must sum the shaded regions and use the result in Parkland arithmetic.",
    "tier": "strictest",
    "source": "Rule of Nines and Parkland references",
    "skill_signature": "burn:rule-of-nines-parkland/adult-major-burn",
    "stem_disambiguators": ["Rule of Nines", "Parkland"],
    "weight_kg": 70,
    "round": 0,
    "derived_values_keyed": {
      "tbsa_pct": 36,
      "parkland_total_ml": 10080,
      "parkland_first8h_ml": 5040,
      "parkland_rate_first8h_ml_hr": 630
    }
  }
}
```

Validation and arithmetic rules:
- `population` is `adult` or `pediatric` and defaults to `adult`.
- `burns` must contain one or more unique supported whole-region keys. Fractional burns and Lund-Browder interpolation are out of v1 scope.
- The fixed table covers anterior/posterior head, trunk, left/right arms, left/right legs, plus genitalia. Each population table sums to exactly 100.
- **Adult content:** Adult Rule of Nines is verified and adult `burn_map` content may proceed. Constants: Head/neck 9% (4.5% ant/post); Trunk 36% (18% ant/post); Each arm 9% (4.5% ant/post); Each leg 18% (9% ant/post); Genitalia/perineum 1%.
- **Pediatric content:** Pediatric `burn_map` content remains **BLOCKED**. Do not use a single modified pediatric Rule of Nines table for generated content. Pediatric content requires age-banded Lund-Browder support or a future deliberate scope decision.
- **Parkland wording rule:** Arithmetic keys use the traditional Parkland formula: `4 mL × body weight kg × %TBSA burned`. Half is given in the first 8 hours and half over the next 16 hours. Timing begins from time of burn injury, not time of arrival. %TBSA includes partial-thickness and full-thickness burns only, not superficial/first-degree. Because modern guidance may use lower starting volumes (e.g., 2 mL), any item keyed to the 4 mL calculation must explicitly say "Using the traditional Parkland formula..." or provide the 4 mL/kg/%TBSA constant in the stem/exhibit.
- `selfCheck` requires `visual_justification` and at least one recognized `derived_values_keyed` value.
- Supported keyed values are `tbsa_pct`, `parkland_total_ml`, `parkland_first8h_ml`, and `parkland_rate_first8h_ml_hr`.
- Parkland derivations require finite positive `meta.weight_kg`. `meta.round` may be `0`, `1`, or `2` and defaults to `0`.
- `selfCheck` recomputes %TBSA from the selected population table and shaded regions, derives Parkland values, applies shared deterministic rounding, and requires exact equality.
- For `fill_in_blank`, every numeric blank answer must exactly match at least one present recomputed derived value after that derivation is rounded. A mismatch reports `self_check_answer_value_mismatch`.
- **Answer-reveal rule:** the SVG may show only `Anterior`, `Posterior`, and the population label. It must not show region percentages, %TBSA, Parkland totals, or rates.
- **Content rule:** the stem must not state the %TBSA if the map is used.
- **STRICTEST tier.** Clinical review must also confirm the visual is necessary and the burn distribution and weight are plausible.

### Kind: `injection_site`

Renders a schematic skin cross-section — epidermis, dermis, subcutaneous tissue, and muscle as labeled bands — with a single needle inserted at the canonical angle and depth for a parenteral `route`. The optional `vessel` field controls whether a blood vessel is rendered and whether the needle is intended to enter it. The visual is load-bearing only when the learner must read the needle's angle, termination layer, or typed vessel relationship off the figure to identify the route (or the target tissue). If the stem names the route or the angle, or the answer is resolvable from the options alone (e.g. "which route is fastest?"), the figure is decorative and the item is invalid.

`injection_site` uses the global default placement (`multiple_choice`, `select_all`, `matrix`); it does **not** support `fill_in_blank` (there is no numeric derivation). The needle's angle, termination depth, and vessel geometry are derived by the renderer — never stored as per-item coordinates on the spec.

```json
{
  "visual": {
    "kind": "injection_site",
    "route": "intramuscular",
    "vessel": "bystander",
    "caption": { "en": "Skin cross-section with needle", "zh": "带针头的皮肤横断面" }
  },
  "meta": {
    "visual_justification": "The learner must read the needle's angle and termination depth from the figure to identify the route; the stem does not name it.",
    "tier": "strictest",
    "source": "Parenteral route angle/depth reference (recorded per route).",
    "skill_signature": "inj:identify-route/intramuscular-90deg",
    "stem_disambiguators": ["injection", "needle angle"],
    "expected": {
      "route": "intramuscular",
      "target": "muscle",
      "vesselEntry": false
    }
  }
}
```

Controlled vocabularies:
- `route`: `intradermal`, `subcutaneous`, `intramuscular`, `intravenous`.
- `vessel` (optional): `target` or `bystander`. Omitted means no vessel is rendered. `target` means the needle enters the vessel and is valid only for `route: "intravenous"`. `bystander` means a vessel is visible but the needle must not intersect it.
- `meta.expected.target` is the canonical termination for the route and is derived, not varied independently in v1: `intradermal → dermis`, `subcutaneous → subcutaneous`, `intramuscular → muscle`, `intravenous → vessel`. The target vocabulary is the four layer keys (`epidermis`, `dermis`, `subcutaneous`, `muscle`) plus `vessel`; v1 routes never terminate in `epidermis`.
- `meta.expected.vesselEntry`, if present, is a boolean audit cue and must match whether the rendered needle enters a target vessel.

Canonical geometry (fixed in the kind, strictest-tier — source-verify before the content lane opens):
- `intradermal` ≈ 10° into dermis; `subcutaneous` 45° into subcutaneous tissue; `intramuscular` 90° into muscle; `intravenous` ≈ 25° into the vessel lumen.
- Angle is measured **from the skin-surface plane**: 0° lies flat along the surface, 90° is perpendicular (deepest).
- Non-IV routes must not render or imply a needle-vessel intersection. If a non-IV item needs a visible vessel as a rejected/distractor cue, use `vessel: "bystander"` and the renderer places it in a deterministic safe zone. If the item does not require a visible vessel, omit `vessel`.

Validation rules:
- `kind` must be `"injection_site"`.
- `route` must be one of `intradermal`, `subcutaneous`, `intramuscular`, `intravenous`.
- `vessel`, if present, must be `target` or `bystander`.
- `caption.en`, if `caption` is present, is required. `caption.zh` is optional but must be non-empty if present.

`selfCheck` rules (necessity + declared-vs-spec consistency; no arithmetic):
- `meta.visual_justification` must be present and non-empty (`self_check_missing_justification`).
- `meta.expected.route` must be present (`self_check_no_expected_cue`) and must equal `visual.route` (`self_check_route_mismatch`).
- If `meta.expected.target` is present, it must equal the canonical target for `visual.route` (`self_check_target_mismatch`).
- `vessel: "target"` is valid only with `route: "intravenous"` (`self_check_target_requires_iv`).
- `route: "intravenous"` must declare `vessel: "target"` (`self_check_iv_requires_target`).
- A target vessel must contain the needle tip (`self_check_target_not_entered`).
- A bystander vessel must not intersect the needle segment (`self_check_unsafe_vessel_crossing`).
- If `meta.expected.vesselEntry` is present, it must equal whether the rendered vessel relation is `target` (`self_check_vessel_entry_mismatch`).

- **Answer-reveal rule:** the SVG may label only the four anatomical layers (in English) and nothing else. It must never render the route name, the insertion angle/degree, any vessel/vein/lumen label, or the route as a `data-*` attribute — any of these hands the learner the answer.
- **Content rule:** the stem must not name the route or the insertion angle when the learner is expected to identify it from the figure.
- **STRICTEST tier.** The route→(angle, target) table is a fixed clinical constant; it must be source-verified and recorded per route before the content lane opens (mirror `lab_trend`/`burn_map`). The independent content reviewer confirms the figure is load-bearing (the answer dies if the visual is removed) and that the depicted route is clinically appropriate for any drug named in the stem.

Future content uses globally unique `inj_*` IDs and follows the [Visual Question Workflow](AGENTS.md#visual-question-workflow).

---

## Per-type structure

### 1. `multiple_choice` — single best answer
```json
{
  "id": "mc_hf_01", "itemType": "multiple_choice",
  "category": "Physiological Adaptation", "topic": "heart failure", "difficulty": "medium",
  "stem": { "en": "...", "zh": "..." },
  "options": [
    { "id": "A", "en": "...", "zh": "..." },
    { "id": "B", "en": "...", "zh": "..." },
    { "id": "C", "en": "...", "zh": "..." },
    { "id": "D", "en": "...", "zh": "..." }
  ],
  "correct": ["B"],
  "rationale": { "correct": {"en":"...","zh":"..."}, "byChoice": [ {"refId":"A","en":"...","zh":"..."}, {"refId":"B","en":"...","zh":"..."}, {"refId":"C","en":"...","zh":"..."}, {"refId":"D","en":"...","zh":"..."} ] },
  "testTakingStrategy": {"en":"...","zh":"..."},
  "glossary": [ {"termEn":"afterload","termZh":"后负荷","defZh":"心室收缩时必须克服的阻力"} ]
}
```
- `options`: 3–5 items, ids `A`,`B`,`C`,…
- `correct`: array with **exactly one** optionId.

### 2. `select_all` — SATA / multiple response
Same shape as `multiple_choice` but:
- `options`: 5–6.
- `correct`: array of **one or more** optionIds (no fixed count).

### 3. `ordered_response` — prioritization / drag-to-order
```json
{
  "itemType": "ordered_response",
  "options": [ {"id":"A","en":"step ...","zh":"..."}, {"id":"B",...}, {"id":"C",...}, {"id":"D",...} ],
  "correct": ["C","A","D","B"]
}
```
- `correct`: **every** optionId, listed in the correct order. Must be a permutation of all option ids (same set, no repeats, no omissions).
- Use only when the sequence is stable in the presented clinical context. If the right order depends on branch conditions ("if X, then..."), split the workflow into a different item type or make the needed condition explicit in the stem/exhibit.

### 4. `fill_in_blank` — numeric (dosage calc) or short text
```json
{
  "itemType": "fill_in_blank",
  "stem": { "en": "Order: 500 mg in 250 mL over 2 h. Infuse at how many mL/hr?", "zh": "..." },
  "blanks": [
    {
      "id": "b1",
      "prompt": { "en": "mL/hr", "zh": "毫升/小时" },
      "acceptable": ["125", "125 mL/hr"],
      "numeric": { "value": 125, "tolerance": 0, "unit": "mL/hr" }
    }
  ]
}
```
- **No `options`.** No top-level `correct`.
- `blanks`: usually length 1; array allows multiple.
- Each blank needs **at least one** of `acceptable` (string match, trimmed + case-insensitive) or `numeric` (`value` ± `tolerance`, optional `unit`). If `numeric` present, an answer that matches no `acceptable` entry is parsed strictly and accepted within tolerance. The whole answer must be one number (optional sign; ASCII digits; commas only in complete 3-digit groups; optional decimal part) followed by nothing, or by a unit. The unit must be the declared `numeric.unit`, a reviewed EN/ZH alias of it in `src/numericUnits.ts`, a reviewed extra for that exact blank (`NUMERIC_SLOT_ALIASES`, keyed `<question id>:<blank id>`: dietary Calories/kcal/千卡/大卡 on four food-energy items, and 岁 on five age blanks only, never on interval or duration blanks; 次 on the PCA demand-count blank `dev_pca_lockout_max_demands_01:b1` only, matching its displayed Chinese unit label), or a unit the item's own `acceptable` list writes beside a number. Author units apply even when the declared unit takes no suffix: a `time` blank whose author wrote `1125 hours` accepts `1125.0 hours`, while `hr`, `h` and `小时` stay unaccepted there. Ranges, extra text, exponents, hex and malformed grouping score 0. There is no unit conversion. A blank with no declared unit takes only its author-listed units, so list ZH unit forms in `acceptable` (or declare the unit) when a unit is likely.

### 5. `matrix` — grid / matrix multiple-choice
Rows are statements/findings; columns are categories. Each row gets a selection.
```json
{
  "itemType": "matrix",
  "matrix": {
    "rows": [ {"id":"r1","en":"Crackles in lung bases","zh":"肺底湿啰音"}, {"id":"r2",...} ],
    "columns": [ {"id":"c1","en":"Expected","zh":"预期"}, {"id":"c2","en":"Unexpected","zh":"非预期"} ],
    "selectionMode": "single_per_row"
  },
  "correct": [ {"rowId":"r1","columnIds":["c2"]}, {"rowId":"r2","columnIds":["c1"]} ]
}
```
- `selectionMode`: `single_per_row` (radio per row, `columnIds` length 1) or `multiple_per_row` (checkboxes, `columnIds` length ≥1).
- `correct`: exactly one entry per row; every `rowId` must exist in `matrix.rows`, every `columnId` in `matrix.columns`.

### 6. `dropdown_cloze` — drop-down rationale / cloze
```json
{
  "itemType": "dropdown_cloze",
  "stem": { "en": "scenario context ...", "zh": "..." },
  "clozeStem": {
    "en": "The client is most at risk for {{1}} due to {{2}}.",
    "zh": "由于 {{2}}，该患者最有可能发生 {{1}}。"
  },
  "dropdowns": [
    { "id": "1", "options": [ {"id":"o1","en":"hypokalemia","zh":"低钾血症"}, {"id":"o2","en":"hyperkalemia","zh":"高钾血症"} ], "correct": "o1" },
    { "id": "2", "options": [ {"id":"o1","en":"loop diuretic use","zh":"袢利尿剂使用"}, {"id":"o2","en":"beta blocker use","zh":"β受体阻滞剂使用"} ], "correct": "o1" }
  ]
}
```
- `clozeStem`: both languages, with `{{id}}` placeholders matching each `dropdowns[].id`. Placeholders must appear in both `en` and `zh`.
- Each dropdown's `correct` is one of its own option ids. No top-level `correct`.

### 7. `case_study` — unfolding NGN case container
`case_study` is a top-level `1.1+` item type for harder NGN practice. It presents shared chart/exhibit data once, then asks 2–6 embedded standalone questions. Schema `1.3+` cases may include `highlight` parts.

```json
{
  "id": "case_sepsis_01",
  "itemType": "case_study",
  "category": "Physiological Adaptation",
  "topic": "sepsis from pneumonia",
  "difficulty": "hard",
  "stem": { "en": "Review the client record and answer the case-study items.", "zh": "..." },
  "caseStudy": {
    "title": { "en": "Unfolding case: suspected sepsis", "zh": "..." },
    "summary": { "en": "Brief case setup", "zh": "..." },
    "exhibits": [
      {
        "id": "triage",
        "title": { "en": "0730 triage note", "zh": "..." },
        "content": { "en": "Vital signs, history, labs, etc.", "zh": "..." },
        "structuredMeasurements": {
          "panels": [
            {
              "kind": "vitals",
              "columns": [{ "id": "arrival", "label": { "en": "Arrival", "zh": "到达时" } }],
              "rows": [
                {
                  "key": "spo2",
                  "label": { "en": "SpO2", "zh": "血氧饱和度" },
                  "values": [{ "columnId": "arrival", "value": "88", "unit": "%" }]
                }
              ]
            }
          ]
        },
        "visual": { "kind": "rhythm_strip", "rhythm": "sinus", "rateBpm": 75 }
      }
    ],
    "stages": [
      {
        "id": "stage_0815",
        "title": { "en": "0815 update", "zh": "..." },
        "trigger": { "en": "The client reports worsening dyspnea.", "zh": "..." },
        "narrative": { "en": "New assessment data are available.", "zh": "..." },
        "timeOffset": "30 minutes later",
        "exhibits": [
          {
            "id": "new_labs",
            "type": "text",
            "title": { "en": "New results", "zh": "..." },
            "content": { "en": "...", "zh": "..." }
          }
        ]
      }
    ],
    "questions": [
      { "id": "case_sepsis_01_part_1", "itemType": "matrix", "stageId": "stage_0815", "...": "full standalone question shape" },
      { "id": "case_sepsis_01_part_2", "itemType": "ordered_response", "answerableAfterStageId": "stage_0815", "...": "full standalone question shape" }
    ]
  },
  "rationale": { "correct": { "en": "Case-level clinical reasoning summary", "zh": "..." } },
  "testTakingStrategy": { "en": "...", "zh": "..." },
  "glossary": []
}
```

- `caseStudy.exhibits`: array, may be empty when a case's opening content is entirely stage-gated (nothing permanently visible before any stage unlocks) — the exam renderer's "Client record" panel skips cleanly when this array is empty. The case as a whole must still carry at least one exhibit somewhere, either here or inside a `caseStudy.stages[].exhibits`. Use concise chart-like content; newline-separated vitals/labs are allowed.
- Exhibit `id` must be unique across the *entire* case — the top-level `exhibits` array and every `caseStudy.stages[].exhibits` array share one namespace, not one each. The flowsheet gate/applicator index canonical exhibits by `caseId/exhibitId` alone, so a repeated id across arrays is unresolvable there (the applicator hard-rejects multiple matches) even though it would otherwise look like two harmless copies. Do not duplicate an exhibit into both the top-level array and a stage as a way to make its content "always visible" — that duplication is also a spoiler risk, since the top-level copy renders unconditionally from the start of the case, ahead of the stage that's supposed to gate it.
- `caseStudy.exhibits[].type`: optional schema `1.6` discriminator string. Current renderer does not consume it; observed canonical value is `"text"`.
- `caseStudy.exhibits[].visual`: optional schema `1.2` visual stimulus. Exhibit `title` and `content` remain required even when a visual is present.
- `caseStudy.exhibits[].structuredMeasurements`: optional schema `1.8` structured table stimulus for validated labs/vitals snapshots. It is additive to `content`; prose stays intact except for pure key-value exhibits handled by the deterministic applicator.
- `structuredMeasurements.population`: optional `"adult" | "peds_child" | "peds_infant"` display/review context for age-dependent interpretation. Omit for adult/default records; pediatric structured measurements must set it explicitly before promotion.
- `structuredMeasurements.panels`: required non-empty array. Each panel has `kind: "labs" | "vitals"`, non-empty `columns`, and non-empty `rows`. One exhibit may carry both labs and vitals panels.
- `structuredMeasurements.panels[].columns[]`: applicator-authored column ids and optional bilingual labels such as `"ED"`, `"1600"`, or `"on admission"`. The renderer never infers columns from source prose.
- `structuredMeasurements.panels[].rows[]`: each row has an allowlist `key`, bilingual `label`, and non-empty `values`. Lab keys must appear in `labs` panels; vital keys must appear in `vitals` panels. The allowlist lives in `src/measurementAllowlist.ts` and includes structured-only non-trend keys such as `sao2`, `troponin_i`, and `uric_acid`.
- `structuredMeasurements.panels[].rows[].values[]`: each value has `columnId`, byte-exact source scalar `value`, accepted input `unit`, optional `bound: ">" | "<"` (schema `2.0`), and optional `context: "post_intervention"`. `columnId` must resolve within the same panel. `value` itself must never carry a comparator token (`<`, `>`, `≤`, `≥`); that is a hard validation failure at every schema version, never a silent strip. Represent a censored source reading such as `aPTT >200 seconds` as the numeric `value` plus the sibling `bound`, transcribed exactly as reported. The extractor never adjusts a bound toward a facility reporting ceiling. `≤` and `≥` have no `bound` representation in this version and remain prose-only exclusions. Flags and reference ranges remain out of scope for structured measurements v1 and must not be stored.
- `caseStudy.stages`: optional unfolding updates, each with at least one exhibit. Schema `1.6` adds optional `trigger` and `narrative` (`{ en, zh }`) plus optional plain string `timeOffset`; these are metadata today and are not rendered as separate controls.
- `caseStudy.questions`: 2–6 embedded questions using any current standalone item type except `bowtie`. Each must include its own full common fields, rationale, strategy, and glossary. An embedded `highlight` requires the enclosing bank to declare schema `1.3`. Schema `1.6` adds optional opaque string `stageId` and `answerableAfterStageId`. Schema `2.1` additionally permits `answerableAfterStageId` to be the exact object `{"kind":"baseline"}` (one own enumerable JSON key; no extra keys); `stageId` remains string-only. Malformed baseline objects fail core validation even without strict unknown-key checking.

`stageId` and ordinary-string `answerableAfterStageId` values are validated here for shape, but parent-stage membership is not a core question-shape rule. The stage-reference audit reports non-resolving references, and raw promotion blocks on every stage-reference finding. Runtime remains fail-open for absent, stale, malformed, or historical/local values that can reach rendering outside strict repository validation. Ordinary strings such as `"baseline"`, `"@@case-baseline"`, or `"admission"` have no special control meaning unless they match an actual declared stage ID.

For an active part, exact typed baseline shows the case title, summary, and global exhibits with zero staged Updates. Otherwise a resolving primary string selects the inclusive stage prefix, then a resolving legacy `stageId` is tried; unresolved or malformed values fall back to all declared stages. No active part or no declared stages yields zero stages. A bad legacy reference remains independently audited even with a baseline primary. Developer Preview's Show all stages and unscoped stacked/review overview retain their show-all behavior.
- Embedded question ids must be unique within the case and differ from the parent case id.
- Case-level `rationale.correct` summarizes the whole case. Each embedded question carries the detailed graded rationale.

### 8. `highlight` — highlight in context (text)

Schema `1.3+`. The instruction or selection criterion lives in `stem`; the passage is an ordered array of bilingual segments. Static segments provide connective text. Selectable segments are learner toggles, and `correct` keys the required subset.

```json
{
  "id": "hl_aki_01",
  "itemType": "highlight",
  "category": "Reduction of Risk Potential",
  "topic": "acute kidney injury",
  "difficulty": "medium",
  "ngnSkill": "analyze_cues",
  "stem": {
    "en": "Highlight the findings that require immediate follow-up.",
    "zh": "标出需要立即跟进的发现。"
  },
  "highlight": {
    "segments": [
      { "id": "s1", "en": "0800 nursing note:", "zh": "0800 护理记录：" },
      { "id": "s2", "en": "Blood pressure 138/82.", "zh": "血压 138/82。", "selectable": true },
      { "id": "s3", "en": "Urine output 12 mL over 4 hours.", "zh": "4 小时尿量 12 毫升。", "selectable": true },
      { "id": "s4", "en": "Potassium 6.4 mEq/L.", "zh": "血钾 6.4 mEq/L。", "selectable": true }
    ],
    "correct": ["s3", "s4"]
  }
}
```

- `segments`: at least one segment. Every segment requires unique `id`, non-empty `en`, and non-empty `zh`.
- `selectable`: optional boolean; omitted means static/non-selectable.
- At least one segment must be selectable, `correct` must be non-empty and duplicate-free, and every keyed id must identify a selectable segment.
- At least one selectable segment must be a distractor. Keying every selectable segment is invalid.
- `rationale.byChoice` is optional. When present, each unique `refId` must identify a selectable segment.
- Segment order is fixed passage order. Adjacent segments render with one space; punctuation belongs inside the segment it attaches to.
- Scoring uses `+/-`: +1 per correct selection, -1 per incorrect selection, floored at 0. `possible` is the number of keyed segments.

### 9. `bowtie` — bow-tie synthesis (standalone)

Schema `1.4+`. Bowtie is a standalone capstone item with three zone-scoped token pools: one condition target, two action targets, and two monitoring-parameter targets.

```json
{
  "id": "bt_dka_01",
  "itemType": "bowtie",
  "category": "Physiological Adaptation",
  "topic": "diabetic ketoacidosis",
  "difficulty": "hard",
  "ngnSkill": "take_action",
  "stem": {
    "en": "Complete the diagram.",
    "zh": "完成图示。"
  },
  "bowtie": {
    "condition": {
      "prompt": { "en": "Most likely condition", "zh": "最可能的病情" },
      "tokens": [
        { "id": "c1", "en": "Diabetic ketoacidosis", "zh": "糖尿病酮症酸中毒" },
        { "id": "c2", "en": "Hyperosmolar state", "zh": "高渗状态" },
        { "id": "c3", "en": "Lactic acidosis", "zh": "乳酸性酸中毒" }
      ],
      "correct": "c1"
    },
    "actions": {
      "prompt": { "en": "Actions to take", "zh": "应采取的措施" },
      "tokens": [
        { "id": "a1", "en": "Begin isotonic IV fluids", "zh": "开始等渗静脉补液" },
        { "id": "a2", "en": "Start the prescribed insulin infusion", "zh": "开始医嘱的胰岛素输注" },
        { "id": "a3", "en": "Give bicarbonate routinely", "zh": "常规给予碳酸氢盐" },
        { "id": "a4", "en": "Give a rapid potassium bolus", "zh": "快速静脉推注钾" }
      ],
      "correct": ["a1", "a2"]
    },
    "parameters": {
      "prompt": { "en": "Parameters to monitor", "zh": "应监测的指标" },
      "tokens": [
        { "id": "p1", "en": "Serum potassium", "zh": "血清钾" },
        { "id": "p2", "en": "Anion gap", "zh": "阴离子间隙" },
        { "id": "p3", "en": "Serum lipase", "zh": "血清脂肪酶" },
        { "id": "p4", "en": "INR", "zh": "国际标准化比值" }
      ],
      "correct": ["p1", "p2"]
    }
  }
}
```

- `bowtie` is top-level only. It may not appear in `caseStudy.questions`.
- Token ids must be globally unique across all three zones. Every token requires non-empty `id`, `en`, and `zh`.
- Within a zone, English display text must be unique and Chinese display text must be unique.
- `condition.correct` is one id from the condition pool. `actions.correct` and `parameters.correct` are duplicate-free arrays of exactly two ids from their respective pools.
- Every zone must include at least one distractor. Reviewed generated content should use at least 3 condition tokens and at least 4 action and 4 parameter tokens.
- `prompt` is optional; when present it requires non-empty `en` and `zh`.
- `rationale.byChoice` is optional in schema. When present, each `refId` must be unique and resolve to a token in any zone. Reviewed content should cover every token unless explicitly waived.
- Token pools are shuffled independently at promotion. Keys remain stable by token id.
- Actions must remain within nursing scope or be clearly framed as prescribed/protocol-directed. Parameters must be nursing-monitorable.
- Scoring is `0/1` per correctly placed target, with no deduction. The fixed maximum is 5 points.

---

## Validation rules (importer + commit-time check)

An item is **invalid → skipped and reported** (never partially rendered) if any apply:
- Missing `id`, `itemType`, `stem.en`, `stem.zh`, `rationale.correct.en/zh`, `testTakingStrategy.en/zh`.
- `category` not in the controlled vocabulary; `difficulty`/`itemType`/`ngnSkill` not in their enums.
- Any required `{ en, zh }` pair with an empty string.
- **option types:** missing `options` or `correct`; a `correct` id not present in `options`; `multiple_choice` `correct` length ≠ 1; `ordered_response` `correct` not a permutation of all option ids.
- **fill_in_blank:** missing `blanks`, or a blank with neither `acceptable` nor `numeric`.
- **matrix:** missing `matrix.rows`/`matrix.columns`/`correct`; a `rowId`/`columnId` not found; `single_per_row` with a `columnIds` length ≠ 1.
- **dropdown_cloze:** a `{{id}}` in `clozeStem` with no matching dropdown (or vice versa); a dropdown `correct` not among its options; placeholders missing from `zh`.
- **highlight:** missing `segments`/`correct`; duplicate segment ids; no selectable segment; a keyed id that is absent or non-selectable; duplicate keyed ids; every selectable segment is keyed; empty segment `en`/`zh`; or a `rationale.byChoice.refId` that is duplicated or does not resolve to a selectable segment.
- **bowtie:** missing zones/tokens; wrong fixed correct counts; a key outside its zone; duplicate key ids; token ids duplicated across zones; duplicate `en` or `zh` display text within a zone; empty token text; no distractor in a zone; an unresolved or duplicate `rationale.byChoice.refId`; embedding in a case study; or use below schema `1.4`.
- **case_study:** typed baseline present below schema `"2.1"` or malformed typed baseline; `meta.schemaVersion` is `"1.0"`; missing `caseStudy.exhibits`; fewer than 2 or more than 6 embedded questions; an embedded question is another `case_study` or a `bowtie`; embedded ids are duplicated; `structuredMeasurements` present below schema `"1.8"`; invalid structured measurement population; malformed structured panels/columns/rows/values; value `columnId` not resolving to the same panel; row key not in the measurement allowlist; unit not accepted for the row key; lab/vital key in the wrong panel kind; a panel value's `value` carrying a raw comparator token (`<`, `>`, `≤`, `≥`); a panel value's `bound` or a structured-measurement `population` present below schema `"2.0"`; or any authored flag/reference-range field in structured measurements. Separately, the flowsheet promotion gate rejects subject-scoped pediatric records whose structured measurements omit a pediatric `population`.
- **visual:** present in a versioned bank below schema `"1.2"`; pacer-bearing `rhythm_strip` present below schema `"1.7"`; `io_trend` present below schema `"1.9"`; placed on an unsupported item type; unknown visual `kind`; invalid rhythm class; out-of-range rate, duration, interval, seed, atrial rate, or conduction ratio.

Report format: `"imported N of M; skipped K (reasons...)"`.

---

## Grading (app must implement consistently)

Scoring is polytomous (partial credit), matching the NGN. Each item yields `{ earned, possible }`. Partial credit contributes to the session score; an item is counted as **mastered** (and removed from spaced-repetition review) only at full marks (`earned === possible`).

- `multiple_choice`: `0/1`. 1 point iff the selection equals the single key.
- `select_all`: `+/-`. +1 per correct selection, -1 per incorrect, floored at 0; `possible` = number of correct options.
- `ordered_response`: `0/1` all-or-nothing on the full permutation.
- `fill_in_blank`: `0/1` per blank; `possible` = number of blanks.
- `matrix` `single_per_row`: `0/1` per row; `possible` = number of rows.
- `matrix` `multiple_per_row`: `+/-` per row, each row floored at 0; `possible` = total correct cells.
- `dropdown_cloze`: `0/1` per dropdown; `possible` = number of dropdowns.
- `highlight`: `+/-` per selectable segment, floored at 0; `possible` = number of keyed segments.
- `bowtie`: `0/1` per target, no deduction; `possible = 5`.
- `case_study`: sum of embedded item points.

---

## Notes

- `highlight` text items are supported in schema `1.3`; standalone bowtie items are supported in schema `1.4`; rationale explanation visuals are supported in schema `1.5`; additive unfolding case-study metadata is supported in schema `1.6`; pacer-bearing `rhythm_strip` visuals are supported in schema `1.7`; case-study exhibit `structuredMeasurements` are supported in schema `1.8`; `io_trend` visuals are supported in schema `1.9`; censored panel values using `bound` and structured-measurement `population` are supported in schema `2.0`; explicit typed-baseline boundaries are supported in schema `2.1`. The current NGN item-type set is complete. Highlight: Table remains deferred.
- Migration from `1.8` to `1.9` requires no content changes. Only banks containing `io_trend` visuals need to declare `meta.schemaVersion: "1.9"`.
- Migration from `1.9` to `2.0` requires no changes to existing records. A bank needs `meta.schemaVersion: "2.0"` when it authors a `bound` or `population` field. Pediatric structured measurements must declare `peds_child` or `peds_infant` before promotion; adult records need not be mass-migrated to declare `adult`.
- Migration from `2.0` to `2.1` requires no changes to existing records. A bank needs `meta.schemaVersion: "2.1"` only when it authors an explicit typed baseline boundary. Existing banks are not mass-migrated merely because 2.1 is supported.
- Rationale/dyad scoring and any explicit linked “X as evidenced by Y” item type remain out of scope; no current item type requires them.
- `case_study` is the v1.1 hard-mode container for multi-part unfolding practice. It deliberately reuses v1.0 embedded item types instead of introducing new grading rules.
- IDs: any unique string is fine. A readable convention like `<type>_<topicslug>_<n>` helps debugging but isn't required.
- Keep `topic` strings consistent across batches (e.g., always `"heart failure"`, not sometimes `"CHF"`) so the coverage tool tallies cleanly. Minor variants can be fuzzy-grouped by the tool.
