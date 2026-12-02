/**
 * R2 B-2 tranche C3 (B-2R, Claude route): gemini_jun05_a_or_trach_suction_51 (banks/gemini-canonical.json questions[49]).
 * P4 positional-reference rewrite. Declared surface: rationale.correct.en, rationale.correct.zh.
 * Generated from DECLARED-SURFACE.json sha256 a93bfa75ed9978c3bbae5ee6f55d657e1741f5b6c2ce0dc7f0ac763010ea086f. Key, options and every other field unchanged.
 * Base item hash (json2) db700e1a28ece63a5543dfd16a97dc29b1f96a5c942e2dece9abca3449da3b1f. Candidate only; integration belongs to a later INT-R2 order.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_or_trach_suction_51";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "The correct sequence for tracheostomy suctioning begins with performing hand hygiene and donning sterile gloves to maintain asepsis. The nurse then hyperoxygenates the client to prevent hypoxemia during the procedure. The catheter is inserted gently without suction until resistance is met or the client coughs. Intermittent suction is applied while withdrawing and rotating the catheter to prevent mucosal damage, limiting suction to 10-15 seconds. Finally, the nurse auscultates the lungs to evaluate the effectiveness of the suctioning and checks oxygen saturation (E).",
    after: "The correct sequence for tracheostomy suctioning begins with performing hand hygiene and donning sterile gloves to maintain asepsis. The nurse then hyperoxygenates the client to prevent hypoxemia during the procedure. The catheter is inserted gently without suction until resistance is met or the client coughs. Intermittent suction is applied while withdrawing and rotating the catheter to prevent mucosal damage, limiting suction to 10-15 seconds. Finally, the nurse auscultates the lungs to evaluate the effectiveness of the suctioning and checks oxygen saturation.",
    note: "R2 B-2R P4 reference rewrite: 1 edit(s) covering 1 occurrence(s); kinds DELETE_REFERENCE." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "气管套管吸痰的正确顺序是：首先进行手卫生并戴上无菌手套以维持无菌操作（A）。随后，护士对患者进行过度给氧以预防吸痰过程中的低氧血症（B）。在不施加负压的情况下，轻轻插入吸痰管直到遇到阻力或患者咳嗽（C）。在缓慢退出吸痰管时进行间歇性抽吸并旋转吸痰管，以防粘膜损伤，时间限制在10-15秒内（D）。最后，护士听诊肺部评估吸痰效果，并检查血氧饱和度（E）。",
    after: "气管套管吸痰的正确顺序是：首先进行手卫生并戴上无菌手套以维持无菌操作。随后，护士对患者进行过度给氧以预防吸痰过程中的低氧血症。在不施加负压的情况下，轻轻插入吸痰管直到遇到阻力或患者咳嗽。在缓慢退出吸痰管时进行间歇性抽吸并旋转吸痰管，以防粘膜损伤，时间限制在10-15秒内。最后，护士听诊肺部评估吸痰效果，并检查血氧饱和度。",
    note: "R2 B-2R P4 reference rewrite: 5 edit(s) covering 5 occurrence(s); kinds DELETE_REFERENCE." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
