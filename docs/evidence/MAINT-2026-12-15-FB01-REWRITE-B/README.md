# MAINT-2026-12-15-FB01-REWRITE-B

The production build opened offline in a fresh headless Chrome context per item at `file:///…/dist/index.html?dev=1`. In Settings → Open Preview Lab → Newest → Live answer, each submission below displayed **Full marks this attempt**. Screenshots show the result after **Show full Chinese**. Stored IDs below refer to bank keys. Display letters can differ.

| Screenshot | Submitted key | English found | 简体中文 |
|---|---|---|---|
| [`trad_ppt_14`](trad_ppt_14.png) | B | Stop the infusion and assess airway | 停止输注，评估气道 |
| [`rhy_vtach_001`](rhy_vtach_001.png) | A, B, F | rapid, regular wide complexes | 快速、规则的宽大波群 |
| [`ekg_b4_sata_07`](ekg_b4_sata_07.png) | A, B, C | chaotic tracing | 波形杂乱 |
| [`trad_batchB_24`](trad_batchB_24.png) | D | Red (immediate) | 红色（立即处理） |
| [`gen_rrp_batch1_09`](gen_rrp_batch1_09.png) | A → C → B → D | mark the tube at the nostril | 于鼻孔处给管道做标记 |

## Verification

Passed `validate-bank -- banks/*.json` (13/13), `audit` and `audit:text-hygiene` (both byte-identical to the pinned base, including existing warnings), `census:check`, `test:schema-bank`, `test:non-mcq-bias`, `test:grading`, `test:highlight`, `test:bowtie`, `test-visuals`, `coverage-report`, `npx tsc -b --pretty false` and `build` including build identity.

Both rhythm_strip payloads match the base exactly. The stems leave rhythm recognition to the strip. The first shows regular wide complexes (VT, 168/min), the second a disorganized tracing (VF). No parity rebaseline was needed.

The rendered stems, overall explanations, per-choice feedback and strategies matched the canonical EN/ZH strings after whitespace normalization. A separate comparison against `f5b9ee580728b200a01d7fcd975b9677ee5295f4` verified each patched record against the intended values and every other record and bank metadata field in the affected files against the base.

| Item | Original fingerprint | Patched fingerprint |
|---|---|---|
| `trad_ppt_14` | `fnv1a64-v1:bc4dc72b58475f58` | `fnv1a64-v1:6f20ee3867ed5899` |
| `trad_batchB_24` | `fnv1a64-v1:b80e7cc824746579` | `fnv1a64-v1:af64c54ad924f02b` |
| `gen_rrp_batch1_09` | `fnv1a64-v1:6eab7d0395dfd171` | `fnv1a64-v1:9e439b97092741bc` |
| `rhy_vtach_001` | `fnv1a64-v1:972f8c8838f2f898` | `fnv1a64-v1:b3de0ae624c6f8c2` |
| `ekg_b4_sata_07` | `fnv1a64-v1:f18c7f4e48454c62` | `fnv1a64-v1:e5c56538af781554` |

Matching SHA-256 digests for the pinned baseline and this branch

- `npm run audit` — `e3a104438160d389ebcccce910ad973be8c2f0c31d444818daa1ac9306b70b8e`
- `npm run audit:text-hygiene` — `a6854f10b8a1cbf0dabad89fdcc2aac9550a4176cee9753615ba5c487802f4d3`
