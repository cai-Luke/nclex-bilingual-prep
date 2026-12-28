# VISUAL-STIMULI-ROADMAP.md

Policy and backlog surface for deterministic, data-derived clinical visuals. Read `AGENTS.md`,
`PROJECT-HISTORY.md`, and `NCLEX-Question-Schema.md` first; those win on any conflict, and this file
does not restate schema shape, per-kind validation rules, or per-kind STRICTEST-TIER source-
verification watch-items — `NCLEX-Question-Schema.md`'s per-kind sections own those.

## Status

See the [visual kind taxonomy](NCLEX-Question-Schema.md#visual-kind-taxonomy) for the
registered kinds. The gating rule below applies to every proposed addition.

Per-kind content-generation volume is tracked live in `BANK-CENSUS.md` and `npm run
coverage-report`, not here — a count restated in this file goes stale the next time content lands.
The one durable, non-arithmetic content-lane gate: **pediatric `burn_map` content remains BLOCKED.**
A single modified pediatric Rule-of-Nines table was rejected for generated content; pediatric burns
require age-banded Lund-Browder support or a future deliberate scope decision (`AGENTS.md`,
`NCLEX-Question-Schema.md`'s `burn_map` section).

## Guiding principle

*If clinical info can be structured data, render it deterministically instead of sourcing an asset*,
with one sharpening filter applied to every candidate:

> **Does the clinical reasoning depend on something a deterministic render can faithfully carry?**

- **Yes, and it's an analytic curve** → waveform renderer (the rhythm-strip/capnography/fetal-
  monitoring family).
- **Yes, and it's plotted/tabulated values** → chart/table/label renderer. Low render-risk, but the
  rendered artifact and the keyed answer must be **arithmetically consistent** (totals,
  concentrations, derived values computed, never asserted) — principle 11 in `DECISIONS.md`.
- **No — the cue is tissue depth, tone, color, or appearance** → *not* on this track. A synthetic
  SVG can only carry a cartoon convention we invented; "reading" it teaches our icon set, not the
  real finding. Use text scenarios or curated licensed photos through a separate pipeline.

**Gating rule (applies to every candidate kind).** Build a renderer only for cues that are *both*
load-bearing *and* faithfully carriable. A render is load-bearing when removing it makes the
question unanswerable or changes its difficulty (principle 6, `DECISIONS.md`). If a kind can be used
decoratively, that is a reason **against** building it, not a neutral — generation prompts treat any
available tool as an invitation and will apply it to questions that don't need it. On an
already-polished product, a decorative-capable renderer is a net negative.

## Drawn observations

Luke’s 2026-12-28 decision in `DECISIONS.md` P6 allows deterministic chest-drain motion,
equipment configurations and a fundal position read from a scale and midline. The
picture must change the answer when swapped for a different configuration. Fundal
firmness stays in the text. Device settings screens remain covered by `device_screen`.
For One More Look, the same decision allows six
[clinical scenes](NCLEX-Question-Schema.md#kind-clinical_scene) and opt-in picture
views of burn maps, fetal tracings and a glucose threshold. The skin-test task
uses ruler marks placed after palpation. Color and tissue appearance cannot
supply a diagnosis. See the schema for payloads and the review ledger for each batch.

## Rejected visual classes (do not build; standing rejections)

- **Pressure-injury staging.** Tissue-depth/appearance judgment; a synthetic wound can't carry it.
  Text scenarios or curated licensed photos via a separate acquisition/review pipeline.
- All original non-goals stand: no AI-generated medical photos, radiology, dermatology, wound
  photos, stock scenarios, or anything needing licensing (`AGENTS.md`).

## Adding a new kind

The taxonomy is append-only in principle, not closed by fiat — but the bar is the same gating rule
above, applied by a human before any code is written, not discovered after. Before proposing a new
kind:

1. Confirm the cue is load-bearing (removing it changes the answer) and faithfully carriable
   (a deterministic render, not an invented icon convention, actually carries the clinical signal).
2. Walk the *Adding a new visual kind (checklist)* in `NCLEX-Question-Schema.md` — that is the
   current, executable process (module contract, registry barrel, `selfCheck`, fixtures, tests).
3. Follow the [Visual Question Workflow](AGENTS.md#visual-question-workflow) for content review,
   promotion, and Luke’s review of the rendered surface before merge.
4. Never AI-generate the visual itself; it must be deterministic, data-derived, and locally rendered
   from structured data, with no raster assets or external files.

## Archived chronology

The completed U0 (registry refactor) through U10 (`injection_site`) implementation record —
per-unit scope, dependencies, and window estimates — is archived at
`Archive/root-cleanup-2026-07-13/VISUAL-STIMULI-ROADMAP-U0-U10-CHRONOLOGY-2026-06-14.md`. The later
`io_trend` (U11) spec is archived at `Archive/U11-IO-TREND-SPEC.md`. Current renderer behavior is
owned by `src/visuals/` and validated by `NCLEX-Question-Schema.md`, not by either archived
document.
