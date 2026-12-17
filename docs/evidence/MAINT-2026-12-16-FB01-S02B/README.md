# MAINT-2026-12-16-FB01-S02B

Codex producer evidence for 14 items. Independent review by Neon is pending on the exact PR head. See the [ledger](../../../BANK-REVIEW-LEDGER.md#maint-2026-12-16-fb01-s02b--standalone-02b-bilingual-repairs) for item-level references. The draft PR records the final evidence commit.

## Pins and scope

Fetched origin/main and live Pages buildId both matched `6faa506cd48033fbe71005b49678829ec430a786`. The production captures below used build `ddc4c1fd238e92f6d7e441c421ccf62c370009a4-2026-12-16T23:57:06.426Z` from the bank commit. The following evidence commit adds only this folder and the ledger entry.

| Bank | Base blob | Tested blob | Changed |
|---|---|---|---|
| Gemini | `1e0c62b3ef3f05fa9c6826bfab1018431e3f239e` | `93ecfd85e65797f51527ed4e0c1601ab03c8fb8e` | 12 / 871 |
| GPT | `e64569b0dafc9f5851dc81e23b9a8f51c26cde0d` | `6899bb874d5ff4ba1518a97c48b761e1810cb766` | 2 / 797 |

[Operation table](operations.json) gives ID, selector path, precondition, replacement and reason for all 162 operations. The [independent recursive comparison](leaf-diff.json) starts with the 13 census paths and Git base blobs. It checks types, ordered object keys, array lengths and each indexed value before consulting the patch list. All 164 differing leaves match the separately enumerated field allowances and the operations exactly. Two array operations each change two values. All 1,952 other top-level records, including 145 case containers, are identical. IDs, refIds, ordering, metadata, schemas and counts are unchanged.

Strict parity passed for the 156 operations excluding the six intentional ZH-only paths on separate in-place copies. The complete canonical runs logged only the following warnings. The glossary term and definition fields were checked separately.

```text
- gemini_p2_09 options[id=B]: zh edited, en untouched — confirm in review
- trad_batchB_05 options[id=D]: zh edited, en untouched — confirm in review
- easy_renal_gi_01 rationale.correct: zh edited, en untouched — confirm in review
- easy_renal_gi_01 testTakingStrategy: zh edited, en untouched — confirm in review
- gemini_c8_08 options[id=C]: zh edited, en untouched — confirm in review
- gpt_fresh_2026_06_22_pharm_05 rationale.correct: zh edited, en untouched — confirm in review
```

## Preview Lab

Chrome 159.0.8154.107, 1280 × 1050, full question-card captures. Open `file:///…/dist/index.html?dev=1`, then Settings → Chinese display → Open Preview Lab → Newest → select ID → Live answer. The middle three links show **Full marks this attempt** after Submit. On tap uses a fresh lab visit, a stem reveal and Show full Chinese after Submit. Always displays both languages. Wrong submissions after Reset local answer showed **Not fully correct**. The extra [Q8 HTTP capture](Q8-http.png) used `python3 -m http.server 38762 --bind 127.0.0.1 --directory dist` and `/index.html?dev=1`.

| Q | Record | Key by stored ID | Before | English | Tap ZH | Both | Wrong |
|---|---|---|---|---|---|---|---|
| Q3 | `trad_batchD_10` | ABD | [Before](Q3-before.png) | [EN](Q3-off.png) | [Tap](Q3-on-tap.png) | [Both](Q3-always.png) | [Wrong](Q3-wrong.png) |
| Q7 | `gemini_p2_09` | C | [Before](Q7-before.png) | [EN](Q7-off.png) | [Tap](Q7-on-tap.png) | [Both](Q7-always.png) | [Wrong](Q7-wrong.png) |
| Q8 | `gemini_backfill_bt_psych_04` | c1 a1 a2 p2 p4 | [Before](Q8-before.png) | [EN](Q8-off.png) | [Tap](Q8-on-tap.png) | [Both](Q8-always.png) | [Wrong](Q8-wrong.png) |
| Q11 | `gpt_fresh_2026_06_22_pharm_05` | q5_c1 q5_a1 q5_a2 q5_p1 q5_p2 | [Before](Q11-before.png) | [EN](Q11-off.png) | [Tap](Q11-on-tap.png) | [Both](Q11-always.png) | [Wrong](Q11-wrong.png) |
| Q12 | `gemini_sic_ngn_2026_06_21_q5` | s2 s3 s5 | [Before](Q12-before.png) | [EN](Q12-off.png) | [Tap](Q12-on-tap.png) | [Both](Q12-always.png) | [Wrong](Q12-wrong.png) |
| Q16 | `gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02` | 125 | [Before](Q16-before.png) | [EN](Q16-off.png) | [Tap](Q16-on-tap.png) | [Both](Q16-always.png) | [Wrong](Q16-wrong.png) |
| Q22 | `trad_pa_13` | ABCD | [Before](Q22-before.png) | [EN](Q22-off.png) | [Tap](Q22-on-tap.png) | [Both](Q22-always.png) | [Wrong](Q22-wrong.png) |
| Q25 | `trad_batchB_05` | A | [Before](Q25-before.png) | [EN](Q25-off.png) | [Tap](Q25-on-tap.png) | [Both](Q25-always.png) | [Wrong](Q25-wrong.png) |
| Q28 | `easy_renal_gi_01` | C | [Before](Q28-before.png) | [EN](Q28-off.png) | [Tap](Q28-on-tap.png) | [Both](Q28-always.png) | [Wrong](Q28-wrong.png) |
| Q29 | `gemini_d1_02_cloze_hypocalcemia` | o1 o1 o1 | [Before](Q29-before.png) | [EN](Q29-off.png) | [Tap](Q29-on-tap.png) | [Both](Q29-always.png) | [Wrong](Q29-wrong.png) |
| Q38 | `gemini_backfill_hl_wellness_08` | s3 s4 s6 | [Before](Q38-before.png) | [EN](Q38-off.png) | [Tap](Q38-on-tap.png) | [Both](Q38-always.png) | [Wrong](Q38-wrong.png) |
| Q46 | `gen_sic_batch2_8` | ACD | [Before](Q46-before.png) | [EN](Q46-off.png) | [Tap](Q46-on-tap.png) | [Both](Q46-always.png) | [Wrong](Q46-wrong.png) |
| Q49 | `gemini_c8_08` | A | [Before](Q49-before.png) | [EN](Q49-off.png) | [Tap](Q49-on-tap.png) | [Both](Q49-always.png) | [Wrong](Q49-wrong.png) |
| Q51 | `gemini_p1_08` | ABCD | [Before](Q51-before.png) | [EN](Q51-off.png) | [Tap](Q51-on-tap.png) | [Both](Q51-always.png) | [Wrong](Q51-wrong.png) |

The browser checked Submit gating, result banners, stems, explanations, choice feedback, displayed markers, strategies and glossary definitions against the bank. The stem audio control was exercised without verifying audible playback. Q8 filled both monitor orders and disabled further selections at capacity. Q16 showed units without the result before typing. Q3 and Q22 keep the revised paired options on equal-height rows at this width. Q22 C/D both display their timing conditions before submission. Q29 separates the elicited twitch from the spontaneous spasm. Q11 retains its protocol cue.

## Grading and history

[Controls and observed scores](grading.json) use fixed expected IDs independent of the bank keys. Answer pools come from the actual records. Compare `scoreQuestion` and `getAnswerCompleteness` in `src/grading.ts` against hit counts for bow-ties, per-slot matches for cloze, exact single choices, and hits minus errors floored at zero for subsets. Empty subsets score zero and are incomplete. Missing and duplicate bow-tie monitors and missing cloze slots were incomplete. Each finite item has one unordered full-credit solution. Q8 p2+p4 earns 5/5, p1+p2 and p1+p4 earn 4/5 and p1+p3 earns 3/5 with c1 and a1+a2. The other 379 finite responses retain their base scores.

| Run | Patterns | Max | Full solutions | Base fingerprint | Candidate fingerprint | Compatibility |
|---|---:|---:|---:|---|---|---|
| Q3 | 32 | 3 | 1 | `fnv1a64-v1:9984d21b40d398d9` | `fnv1a64-v1:ca6ea4acf74f4cc7` | changed |
| Q7 | 4 | 1 | 1 | `fnv1a64-v1:13c3af374b8ea9bb` | `fnv1a64-v1:f03a08c6f8b4efc7` | changed |
| Q8 | 108 | 5 | 1 | `fnv1a64-v1:f4f3c89a3f380b1a` | `fnv1a64-v1:f3245f019da5a5c9` | changed |
| Q11 | 144 | 5 | 1 | `fnv1a64-v1:db639a1b8427e04e` | `fnv1a64-v1:db639a1b8427e04e` | match |
| Q12 | 32 | 3 | 1 | `fnv1a64-v1:2afde95180973bb2` | `fnv1a64-v1:2afde95180973bb2` | match |
| Q16 | 21 probes | 1 | numeric | `fnv1a64-v1:abd01f573259b6d2` | `fnv1a64-v1:7e661e1e9d7fd48e` | changed |
| Q22 | 32 | 4 | 1 | `fnv1a64-v1:47050566af937c6c` | `fnv1a64-v1:82e1dd8d5f80a1ab` | changed |
| Q25 | 4 | 1 | 1 | `fnv1a64-v1:3fa4c3da2bb6aedf` | `fnv1a64-v1:4761e825ca998cbd` | changed |
| Q28 | 4 | 1 | 1 | `fnv1a64-v1:d9cbf80147e2932c` | `fnv1a64-v1:d9cbf80147e2932c` | match |
| Q29 | 27 | 3 | 1 | `fnv1a64-v1:f35e2703056c91ea` | `fnv1a64-v1:7a5bb23b9b999b96` | changed |
| Q38 | 32 | 3 | 1 | `fnv1a64-v1:40ba438919f38ad3` | `fnv1a64-v1:40ba438919f38ad3` | match |
| Q46 | 32 | 3 | 1 | `fnv1a64-v1:17ef35ae28be43b5` | `fnv1a64-v1:adea998340432dee` | changed |
| Q49 | 4 | 1 | 1 | `fnv1a64-v1:7519bacecbe28b32` | `fnv1a64-v1:7295637a3c511b9c` | changed |
| Q51 | 32 | 4 | 1 | `fnv1a64-v1:cc650dc5255f51b8` | `fnv1a64-v1:d315eb7d01ea5787` | changed |

The 487 finite patterns comprise 108 + 144 bow-ties, four sets of 32 SATA subsets, two sets of 32 highlight subsets, 27 cloze combinations and four sets of four single choices. Q16 separately accepts 125, 125.0 and 125 mL/hr, rejects 167, 166.7, 124.99 and 125.01, and keeps tolerance zero. The original number passes only on base. The shared parser still accepts 125 mg/hr, 125foo, 1,25 and 1.25e2 just as base accepts their 167 counterparts. This limitation is outside scope.

The comparison used `questionFingerprint` and `entryCompatibility` from `src/completedMemory.ts`. Ten changed, four match and missing fingerprints returned legacy-unverified. Preview Lab does not save results. Tests used synthetic history and did not open any personal saved sessions.

## Command results

All passed on the bank commit. The final head rerun is reported in the PR.

- `npm run validate-bank -- banks/*.json` passed all 13 banks.
- `npm run audit` and `npm run audit:text-hygiene` matched base byte for byte, including existing warnings. Output SHA-256 values were `e3a104438160d389ebcccce910ad973be8c2f0c31d444818daa1ac9306b70b8e` and `a6854f10b8a1cbf0dabad89fdcc2aac9550a4176cee9753615ba5c487802f4d3` respectively.
- `npm run census:check` passed without regeneration.
- `npm run test:schema-bank`, `npm run test:grading`, `npm run test:highlight`, `npm run test:bowtie`, `npm run test:non-mcq-bias` and `npm run test:review-memory` passed.
- `npx tsc -b --pretty false` and `npm run build` passed, including build identity validation.
