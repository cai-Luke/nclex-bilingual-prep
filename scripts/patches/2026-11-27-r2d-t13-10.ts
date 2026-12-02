import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_hpm_ngn_2026_06_22_q8",
    path: ["clozeStem", "zh"],
    before: "护士正在指导新手妈妈关于降低婴儿猝死综合征（SIDS）风险的安全睡眠指南。护士指导称，婴儿睡眠时应始终处于{{position}}。睡眠表面必须是{{surface}}床垫，且婴儿床内{{items}}。",
    after: "护士向一位新手妈妈讲解如何让婴儿安全入睡，以降低婴儿猝死综合征（SIDS）的风险。每次放婴儿睡觉时，都应将婴儿摆成{{position}}。婴儿应睡在{{surface}}床垫上，婴儿床内物品应符合以下要求：{{items}}。",
  }),
]);
