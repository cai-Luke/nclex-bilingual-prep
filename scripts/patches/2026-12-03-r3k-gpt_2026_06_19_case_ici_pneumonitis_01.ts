import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_2026_06_19_case_ici_pneumonitis_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q1"},"highlight","segments",{"id":"s1"},"en"],
    before: "New dry cough began 4 days ago, 9 days after pembrolizumab cycle 4.",
    after: "The client completed cycle 4 of pembrolizumab nine days ago and developed a new dry cough four days ago.",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_2026_06_19_case_ici_pneumonitis_01_q1"},"highlight","segments",{"id":"s1"},"zh"],
    before: "患者于第 4 周期帕博利珠单抗治疗后 9 天出现干咳，起病至今已有 4 天。",
    after: "患者于9天前完成第4周期帕博利珠单抗治疗，4天前出现新发干咳。",
  }),
  setValue({
    id,
    path: ["caseStudy","exhibits",{"id":"baseline_assessment"},"content","zh"],
    before: "患者报告新发干咳4天，从停车场走来时比平时更气促。否认发热、咯血和胸痛。生命体征：T 98.8 °F (37.1 °C)，HR 92，BP 134/78，RR 20，室内空气SpO2 93%。肺部听诊：双侧肺底可闻及轻微吸气性爆裂音；无哮鸣音、干湿啰音或喘鸣。无外周水肿或颈静脉怒张。口腔黏膜湿润，毛细血管再充盈<2秒，肠鸣音存在，皮肤温暖干燥。她能说完整句子，但较长语句后会短暂停顿换气。",
    after: "患者报告新发干咳4天，从停车场走来时比平时更气促。否认发热、咯血和胸痛。生命体征：T 98.8 °F (37.1 °C)，HR 92，BP 134/78，RR 20，室内空气SpO2 93%。肺部听诊：双侧肺底可闻及轻微吸气性爆裂音；无哮鸣音、干啰音或喘鸣。无外周水肿或颈静脉怒张。口腔黏膜湿润，毛细血管再充盈<2秒，肠鸣音存在，皮肤温暖干燥。她能说完整句子，但较长语句后会短暂停顿换气。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
