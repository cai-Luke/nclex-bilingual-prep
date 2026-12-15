# MAINT-2026-12-15-FB01-REWRITE-D

**[Current evidence for r2](r2/README.md)** covers the single timing blank. The original two-limit exercise and results below are retained as the r1 record.

The production build opened offline in a fresh headless Chrome context per item at `file:///…/dist/index.html?dev=1`. In Settings → Open Preview Lab → Newest → Live answer, each submission below displayed **Full marks this attempt**. Screenshots show the result after **Show full Chinese**. Stored IDs below refer to bank keys. Display letters can differ.

| Screenshot | Submitted key | English found | 简体中文 |
|---|---|---|---|
| [`gen_psi_batch2_05`](gen_psi_batch2_05.png) | b1 = 0.6 · b2 = 1.2 | reference interval of 0.6–1.2 mEq/L | 参考区间为 0.6 至 1.2 mEq/L |

## Verification

Passed `validate-bank -- banks/*.json` (13/13), `audit` and `audit:text-hygiene` (both byte-identical to the pinned base, including existing warnings), `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `coverage-report`, `npx tsc -b --pretty false` and `build` including build identity.

The new test failed against the original bank on 0.5 and 1.2 (2/2 instead of 1/2). With both tolerances set to zero, the existing grader awards 0/2 for 0.5 and 1.3 together, and 2/2 for .6 and 1.20. No shared grader or renderer code changed. The supplied MLabs interval is a laboratory reference. Maintenance targets are individualized.

The rendered stem, overall explanation and strategy matched the canonical EN/ZH strings after whitespace normalization. A separate comparison against `f5b9ee580728b200a01d7fcd975b9677ee5295f4` verified each patched record against the intended values and every other record and bank metadata field in the affected files against the base.

| Item | Original fingerprint | Patched fingerprint |
|---|---|---|
| `gen_psi_batch2_05` | `fnv1a64-v1:174a22d79695a9f8` | `fnv1a64-v1:85fca05634f81f0b` |

Matching SHA-256 digests for the pinned baseline and this branch

- `npm run audit` — `e3a104438160d389ebcccce910ad973be8c2f0c31d444818daa1ac9306b70b8e`
- `npm run audit:text-hygiene` — `a6854f10b8a1cbf0dabad89fdcc2aac9550a4176cee9753615ba5c487802f4d3`

## Boundary checks

Points out of two from the real bank item. The browser column shows Preview Lab submissions on the production file build. A dash means that pair was checked through the grader only.

| Lower | Upper | Base | Patched | Browser |
|---|---|---|---|---|
| 0.5 | 1.2 | 2 | 1 | — |
| 0.59 | 1.2 | 2 | 1 | 1 |
| 0.6 | 1.2 | 2 | 2 | 2 |
| .6 | 1.20 | 2 | 2 | 2 |
| 0.60 | 1.2 | 2 | 2 | 2 |
| 0.6 | 1.21 | 2 | 1 | 1 |
| 0.6 | 1.3 | 2 | 1 | — |
| 0.5 | 1.3 | 2 | 0 | 0 |
