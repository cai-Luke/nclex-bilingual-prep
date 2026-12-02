import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_nurse_provider_conflict_01_bowtie",
    path: ["stem","zh"],
    before: "第 3 阶段综合：一名合并 CKD 的术后患者血钾 3.1 mEq/L。值班住院医开出氯化钾 40 mEq 加入 100 mL 生理盐水、经外周 IV 1 小时输完的医嘱；但病区流程规定外周补钾限于 10 mEq/100 mL 和 10 mEq/hr，并要求核对肾功能。护士质疑该医嘱；住院医坚持执行，却未回应流程或 eGFR 34 mL/min 的问题。护士按指挥链处理，未执行不安全医嘱，并取得 10 mEq/100 mL、1 小时输完的修正医嘱。请完成 bow-tie 图。",
    after: "第 3 阶段综合：一名合并 CKD 的术后患者血钾 3.1 mEq/L。值班住院医开出氯化钾 40 mEq 加入 100 mL 生理盐水、经外周 IV 1 小时输完的医嘱；但病区流程规定外周补钾限于 10 mEq/100 mL 和 10 mEq/hr，并要求核对肾功能。护士质疑该医嘱；住院医坚持执行，却未回应流程或 eGFR 34 mL/min 的问题。护士按指挥链处理，未执行不安全医嘱，并取得 10 mEq/100 mL、1 小时输完的修正医嘱。请完成蝴蝶结图。",
  }),
  setValue({
    id: "gpt_case_nurse_provider_conflict_01_bowtie",
    path: ["testTakingStrategy","zh"],
    before: "做 bow-tie 题时要分清每个区域：先识别安全问题，再选择护士职责范围内的措施，最后选择能证明方案有效的监测资料。",
    after: "做蝴蝶结图题时，按区域分别作答：先识别安全问题，再选择护士职责范围内的措施，最后选择能够证实方案有效的监测资料。",
  }),
]);
