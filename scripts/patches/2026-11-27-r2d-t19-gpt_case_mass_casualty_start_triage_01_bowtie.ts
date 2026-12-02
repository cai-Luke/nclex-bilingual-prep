import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_mass_casualty_start_triage_01_bowtie",
    path: ["testTakingStrategy","zh"],
    before: "做bowtie题时，先把病情/情境与整体模式匹配，再选择由该情境直接推出的行动和监测，排除常规护理反射。",
    after: "做弓形题时，先根据全部线索判断最符合的情境，再选择直接针对该情境的措施和监测指标，避免仅凭惯例选择常规护理措施。",
  }),
]);
