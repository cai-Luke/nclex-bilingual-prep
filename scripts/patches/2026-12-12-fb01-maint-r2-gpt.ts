import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10",
    path: ["stem"],
    before: {"en": "A client recovering from an ischemic stroke has right-sided weakness and mild dysphagia. Speech therapy recommends nectar-thick liquids, upright positioning for meals, and supervised swallowing strategies. Classify each care-plan action.", "zh": "一名缺血性卒中恢复期患者有右侧无力和轻度吞咽困难。言语治疗建议使用花蜜状稠度（轻度稠）液体、进餐时直立体位，并监督吞咽策略。将每项护理计划行动分类。"},
    after: {"en": "A client recovering from an ischemic stroke has right-sided weakness and mild dysphagia. Speech therapy recommends nectar-thick liquids, upright positioning for meals, and supervised swallowing strategies. Classify each care-plan action.", "zh": "一名缺血性卒中恢复期患者有右侧无力和轻度吞咽困难。言语治疗建议使用花蜜状稠度液体、进餐时直立体位，并监督吞咽策略。将每项护理计划行动分类。"},
    note: "MAINT-2026-12-12-FB01-MAINT r2 ZH nectar-thick (Sol): keep the legacy nectar-thick term without claiming an IDDSI level equivalence.",
  }),
]);
