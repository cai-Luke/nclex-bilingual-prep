import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_balance5_2026_07_16_dc_psychotropic_medications_09",
    path: ["rationale","correct","zh"],
    before: "Bupropion XL 禁用于当前或既往诊断为神经性贪食症的患者，因为此类患者使用该药时观察到更高的癫痫发作发生率。护士应暂不给予新医嘱剂量并澄清医嘱，而不是自行修改或给药。",
    after: "安非他酮缓释片（XL）禁用于目前或既往诊断为神经性贪食症的患者，因为在这类患者中观察到较高的癫痫发作率。护士应暂缓给药并核实这项新医嘱，不能自行改动剂量或直接给药。",
  }),
  setValue({
    id: "gpt_balance5_2026_07_16_dc_psychotropic_medications_09",
    path: ["stem","zh"],
    before: "一名病历中记录有既往神经性贪食症诊断的患者收到新的 bupropion XL 医嘱。",
    after: "一名病历中明确记载有神经性贪食症病史的患者，新开了安非他酮缓释片（XL）的医嘱。",
  }),
]);
