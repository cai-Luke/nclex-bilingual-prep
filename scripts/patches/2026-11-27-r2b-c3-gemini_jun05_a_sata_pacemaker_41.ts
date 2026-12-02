/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_sata_pacemaker_41 (banks/gemini-canonical.json questions[39]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) e30aa8b74a638f4941abc80a906e63455d337d0b81959f4a7615ce90184e0128. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_sata_pacemaker_41";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Pacemaker precautions include avoiding shoulder extension (lifting the arm above the shoulder, A) to prevent lead dislodgement, carrying an ID card, checking the pulse daily, and avoiding prolonged exposure near anti-theft systems (E). MRI is not automatically safe after pacemaker implantation; some devices are MRI-conditional, but MRI requires device-specific clearance, appropriate programming, monitoring, and facility protocol. Therefore, stating that MRI is safe without device-specific clearance is not an appropriate discharge instruction.",
    after: "Pacemaker precautions include avoiding shoulder extension (lifting the arm above the shoulder, A) to prevent lead dislodgement, carrying an ID card, checking the pulse daily, and avoiding prolonged exposure near anti-theft systems. MRI is not automatically safe after pacemaker implantation; some devices are MRI-conditional, but MRI requires device-specific clearance, appropriate programming, monitoring, and facility protocol. Therefore, stating that MRI is safe without device-specific clearance is not an appropriate discharge instruction.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "起搏器防范措施包括避免肩部过度伸展（将起搏器侧手臂抬高超过肩部，A）以防导线移位，随身携带起搏器识别卡（B），每日测量脉搏（D），以及避免长时间停留在防盗系统附近（E）。植入起搏器后 MRI 并非自动安全；有些设备属于 MRI 条件兼容型，但接受 MRI 前必须进行设备特异性确认、适当程控、监测，并遵循机构流程。因此，告知患者无需特殊设备评估即可安全进行 MRI 检查不是恰当的出院指导。",
    after: "起搏器防范措施包括避免肩部过度伸展（将起搏器侧手臂抬高超过肩部，A）以防导线移位，随身携带起搏器识别卡，每日测量脉搏，以及避免长时间停留在防盗系统附近。植入起搏器后 MRI 并非自动安全；有些设备属于 MRI 条件兼容型，但接受 MRI 前必须进行设备特异性确认、适当程控、监测，并遵循机构流程。因此，告知患者无需特殊设备评估即可安全进行 MRI 检查不是恰当的出院指导。",
    note: "R2 B-2R P4 reference rewrite: 3 edit(s) covering 3 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
