/**
 * R3-R tranche T05 (class B, B-2R rules; OPUS_PRODUCES): gemini_jun05_a_sata_pacemaker_41 (banks/gemini-canonical.json questions[39]).
 * R3F-0183: residual stored-ID letter A after a comma inside a content parenthetical removed in both rationales (P4); the parenthetical already names the option content.
 * Declared surface: rationale.correct.{en,zh}. Key, options and every other field unchanged.
 * Generated from DECLARED-SURFACE.json sha256 acbecb1e058f18efc7c7f6bd3e79b1612bab23447dc9a698efe112ca688b2038.
 * Base item hash (json2) ea426d1118cb56a4e2250559921e999a7baa964abd197f2414d99dc4003db1ab. Candidate only; integration belongs to a later INT-R3 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_pacemaker_41";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Pacemaker precautions include avoiding shoulder extension (lifting the arm above the shoulder, A) to prevent lead dislodgement, carrying an ID card, checking the pulse daily, and avoiding prolonged exposure near anti-theft systems. MRI is not automatically safe after pacemaker implantation; some devices are MRI-conditional, but MRI requires device-specific clearance, appropriate programming, monitoring, and facility protocol. Therefore, stating that MRI is safe without device-specific clearance is not an appropriate discharge instruction.",
    after: "Pacemaker precautions include avoiding shoulder extension (lifting the arm above the shoulder) to prevent lead dislodgement, carrying an ID card, checking the pulse daily, and avoiding prolonged exposure near anti-theft systems. MRI is not automatically safe after pacemaker implantation; some devices are MRI-conditional, but MRI requires device-specific clearance, appropriate programming, monitoring, and facility protocol. Therefore, stating that MRI is safe without device-specific clearance is not an appropriate discharge instruction.",
    note: "R3F-0183: remove letter A and its separator; content already named (P4)." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "起搏器防范措施包括避免肩部过度伸展（将起搏器侧手臂抬高超过肩部，A）以防导线移位，随身携带起搏器识别卡，每日测量脉搏，以及避免长时间停留在防盗系统附近。植入起搏器后 MRI 并非自动安全；有些设备属于 MRI 条件兼容型，但接受 MRI 前必须进行设备特异性确认、适当程控、监测，并遵循机构流程。因此，告知患者无需特殊设备评估即可安全进行 MRI 检查不是恰当的出院指导。",
    after: "起搏器防范措施包括避免肩部过度伸展（将起搏器侧手臂抬高超过肩部）以防导线移位，随身携带起搏器识别卡，每日测量脉搏，以及避免长时间停留在防盗系统附近。植入起搏器后 MRI 并非自动安全；有些设备属于 MRI 条件兼容型，但接受 MRI 前必须进行设备特异性确认、适当程控、监测，并遵循机构流程。因此，告知患者无需特殊设备评估即可安全进行 MRI 检查不是恰当的出院指导。",
    note: "R3F-0183: zh sibling of the same removal (P4)." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
