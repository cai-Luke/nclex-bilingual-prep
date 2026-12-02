import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gbs_respiratory_compromise_01_bowtie",
    path: ["bowtie","actions","tokens",2,"zh"],
    before: "使用BiPAP替代插管",
    after: "启动双水平气道正压通气（BiPAP）代替气管插管",
  }),
  setValue({
    id: "gpt_case_gbs_respiratory_compromise_01_bowtie",
    path: ["rationale","byChoice",5,"zh"],
    before: "错误。BiPAP不能保护气道；在咳嗽差和咽反射受损的患者中可能延误明确的气道处理。",
    after: "错误。双水平气道正压通气（BiPAP）不能保护气道。对于咳嗽无力且咽反射受损的患者，这种做法可能延误建立可靠的人工气道。",
  }),
]);
