// MAINT-2026-12-23-FB01-W17-S20-MECH · s20 mechanical + bow_03 cue (visual-canonical)
// Preconditions from 2bb4c1662913d3d253f561c26eaa7b8b44862f5b
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b5_sata_06",
    path: ["testTakingStrategy"],
    before: {"en": "Analyze post-op safety rules. raising the arm can pull leads (select A). monitoring is needed (select B). medical warnings are standard (select C, D). MRIs are magnetically dangerous (eliminate E). cell phones interfere (eliminate F).", "zh": "分析术后安全规则。抬起手臂可能会拉扯导线（选择A）。需要进行监测（选择B）。医疗警示是标准操作（选择C、D）。MRI存在磁性危险（排除E）。手机存在干扰（排除F）。"},
    after: {"en": "Sort each instruction by pacemaker safety principle: protect the new leads, monitor the pacing rate, make sure every clinician knows about the device, and avoid strong magnetic or electromagnetic exposure, such as an unscreened MRI or a phone kept over the generator.", "zh": "按起搏器安全原则判断每条指导：保护新植入的电极导线，监测起搏心率，确保所有医务人员知道患者装有起搏器，并避免强磁场或电磁干扰，例如未经筛查的MRI检查或将手机放在起搏器发生器上方。"},
    note: "MAINT-2026-12-23-FB01-W17-S20-MECH: s20 Q18: strategy no longer names options by stored letters (display order differs); semantic wording, EN/ZH. No key change.",
  }),
]);
