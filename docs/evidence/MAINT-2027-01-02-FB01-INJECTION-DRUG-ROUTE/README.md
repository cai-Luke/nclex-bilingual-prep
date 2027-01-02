# MAINT-2027-01-02-FB01-INJECTION-DRUG-ROUTE

Batch 24 decision D4, approved by Luke on 2027-01-01. Base `dec70ef94b18f5476906d748c10d38c18931ae64`. Producer: Claude. **All of the new wording, EN and ZH, is new Claude wording.**

| Retired (gpt-canonical) | What it asked |
|---|---|
| `gpt_injection_smoke_2026_06_15_mc_subcutaneous_02` | Which route does the needle tip show? |
| `gpt_injection_smoke_2026_06_15_mc_layer_highlight_05` | Which tissue layer is the target? |

| New (claude-canonical) | Key |
|---|---|
| `inj_claude_2027_01_02_heparin_placement_01` | A: give as planned. Preventive heparin belongs in subcutaneous fat. |
| `inj_claude_2027_01_02_hepatitis_b_placement_02` | C: 90-degree angle, needle long enough to reach muscle. The plan shown is subcutaneous. |

Both new questions use the same subcutaneous diagram and the same four options. The learner must read the tissue from the diagram and know what the drug needs, and the same picture is right for one drug and wrong for the other. The stems do not name the tissue.

## For the reviewer
- Please check both clinical claims against the sources below, in EN and ZH, including "deep subcutaneous" and the hepatitis B statement that a dose given by another route should be repeated.
- Is the abdomen plus heparin 5,000 units every 8 hours clear enough to mean the preventive subcutaneous dose?
- Is either answer given away by the stem or by the options?
- Two questions with the same options could be met in one session. Is that acceptable, given opposite answers?

## Sources
- [FDA heparin label, DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=62cfd1bb-894f-4429-b362-1e40981dccc6), sections 2.1 and 2.7.
- [CDC vaccine administration best practices](https://www.cdc.gov/vaccines/hcp/imz-best-practices/vaccine-administration.html).

## Effects
- The new IDs have no finder credit. The two retired IDs leave the question set, and saved history for them no longer maps to a question.
- `banks-provenance.json` is not regenerated here, because it reads the commit that first added each ID.

## Evidence
- `field-delta-check.txt`: only those two records removed and two added. Every other record and the order are unchanged.
- Raw file passed `gate:raw`, then `promote` and `consolidate`. Raw SHA-256 `f9082e1d5b3e906d8fe5a87e61ddaf7e0a4bdb0f43f7dfcc438a177d73da548b`, promoted SHA-256 `038271da0ba85b4204ec665f5d0e79be8997e97b375602e9f06b8faaf9aef78b`.
- Visual parity receipt: `audit/visual-parity-rebaseline-2027-01-02T03-42-09-312Z/receipt.json`. Two entries removed, two added, none changed. The promoted-visual survey manifest was regenerated for the same swap.
- Local Promotion Gate steps, strict `validate-bank`, `test:grading` and `test:glossary-match`.
