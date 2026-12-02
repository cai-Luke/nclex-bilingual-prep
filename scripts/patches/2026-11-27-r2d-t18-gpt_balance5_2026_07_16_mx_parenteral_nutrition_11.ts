import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_balance5_2026_07_16_mx_parenteral_nutrition_11",
    path: ["matrix","rows",5,"zh"],
    before: "药房标签与患者、Nutrilipid 20% 医嘱、给药途径和给药时间均一致。",
    after: "药房标签上的患者信息、脂肪乳注射液（Nutrilipid 20%）、给药途径和给药时间均与医嘱相符。",
  }),
  setValue({
    id: "gpt_balance5_2026_07_16_mx_parenteral_nutrition_11",
    path: ["rationale","correct","zh"],
    before: "Nutrilipid 20% 应为均匀、白色、乳状的乳剂，且容器完整。分层、颗粒、变色或容器损坏都需要弃用或更换产品。根据题干所述机构规则，标签不一致必须暂缓并澄清。",
    after: "脂肪乳注射液（Nutrilipid 20%）应呈均匀的乳白色，容器应完好。如有分层、颗粒、变色或容器破损，应弃用或更换。按本机构规定，标签与医嘱不符时，应暂缓给药并核实。",
  }),
  setValue({
    id: "gpt_balance5_2026_07_16_mx_parenteral_nutrition_11",
    path: ["stem","zh"],
    before: "护士正在核对一袋医嘱的 Nutrilipid 20%，准备与肠外营养一起给药。机构规定，任何医嘱与标签不一致都必须先暂缓并澄清后才能给药。请把每项发现分类为可继续核对，或必须暂缓且不得给药；有物理缺陷的产品应更换。",
    after: "护士正按医嘱核对一袋脂肪乳注射液（Nutrilipid 20%），准备与肠外营养一同给予。机构规定，标签与医嘱有任何不符，均须暂缓给药并核实。请将各项发现归入“可继续核对”或“须暂缓，不得给药”。若产品本身有物理缺陷，应予更换。",
  }),
]);
