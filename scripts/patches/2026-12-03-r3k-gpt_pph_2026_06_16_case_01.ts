import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_pph_2026_06_16_case_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_pph_2026_06_16_case_01_q2"},"dropdowns",{"id":"dd_best_evidence"},"options",{"id":"dd_evidence_type"},"en"],
    before: "the client is O-positive with a negative antibody screen",
    after: "the client is O-positive and a type and screen was sent on admission",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_pph_2026_06_16_case_01_q2"},"dropdowns",{"id":"dd_best_evidence"},"options",{"id":"dd_evidence_type"},"zh"],
    before: "患者 O 型 Rh 阳性且抗体筛查阴性",
    after: "患者为 O 型 Rh 阳性，入院时已送检标本进行血型鉴定和抗体筛查",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_pph_2026_06_16_case_01_q4"},"options",{"id":"act_crossmatch"},"en"],
    before: "Have another team member send the type and crossmatch specimen immediately.",
    after: "Have another team member contact the blood bank now to check when the two requested units of packed red blood cells will be available.",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_pph_2026_06_16_case_01_q4"},"options",{"id":"act_crossmatch"},"zh"],
    before: "由另一名团队成员立即送检配血标本。",
    after: "请另一名团队成员立即联系血库，确认已申请的两单位浓缩红细胞何时可供使用。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
