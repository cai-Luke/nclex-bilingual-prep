import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "cs_ngn_009_serotonin",
    path: ["rationale"],
    before: {"correct": {"en": "Distinguishing between Serotonin Syndrome and NMS is vital for correct antidote selection.", "zh": "区分血清素综合征和 NMS 对于正确选择解毒剂至关重要。"}},
    after: {"correct": {"en": "Serotonin syndrome and NMS need to be told apart because their management differs. Both start with stopping the causative drug and supportive care, including cooling for hyperthermia. Syndrome-specific agents may then be considered by severity: cyproheptadine for serotonin syndrome, or dantrolene for severe rigidity and hyperthermia in NMS.", "zh": "需要区分血清素综合征和 NMS，因为两者的处理不同。两者都以停用致病药物和支持治疗（包括针对高热的降温）为基础。之后可根据严重程度考虑针对性药物：血清素综合征可用赛庚啶，NMS 出现严重肌强直和高热时可用丹曲林。"}},
    note: "MAINT-2026-12-10-CSB4B r3 (GPT R3): parent rationale said differentiation is vital for 'correct antidote selection'; now stopping the drug and supportive care come first, with syndrome-specific agents by severity.",
  }),
]);
