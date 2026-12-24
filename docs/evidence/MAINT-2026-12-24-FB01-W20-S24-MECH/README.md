# MAINT-2026-12-24-FB01-W20-S24-MECH evidence

- `history-check.txt`: `npx tsx docs/evidence/MAINT-2026-12-24-FB01-W20-S24-MECH/history-check.ts 49e3d10 <bank:id>...` for the 5 records. ALL PASS; only Q30 and Q52 fingerprints change; keys and ID order unchanged (bowtie key checked in the patch: no `correct` field touched).
- `r1-<id>-pre.png` / `r1-<id>.png`: Preview Lab on a local build of this branch, ZH revealed. Checks: Q30 "five clients"/五名患者 present, "four clients" absent; Q52 "Stage 3", 阶段 3, "vital signs and labs", 生命体征 absent, new bt_c3 feedback EN/ZH present; Q17 no " - s2" or "- s6", "(112/68 mmHg)" EN/ZH present; Q56 "pathophysiology"/病理生理学 present, old terms absent.
