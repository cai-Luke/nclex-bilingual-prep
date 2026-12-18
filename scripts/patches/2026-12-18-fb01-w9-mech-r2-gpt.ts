// MAINT-2026-12-18-FB01-W9-MECH r2 · applies on top of the r1 patches (head df6d3db)
// Independent #180 review returns M8 and M10 (reviewer wording verbatim). M1 was a ledger-only correction.
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_2026_07_03_2114_t3_insulin_correction_fib_04",
    path: ["rationale", "byChoice", {"refId": "b1"}, "en"],
    before: "Use the range that contains 312 mg/dL. It is above 301 and not above 350, so the ordered dose is 8 units.",
    after: "Use the range that contains 312 mg/dL. It falls within the inclusive 301–350 mg/dL range, so the ordered dose is 8 units.",
    note: "#180 review M8 (Luke): 301-350 range is inclusive; reviewer wording.",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t3_insulin_correction_fib_04",
    path: ["rationale", "byChoice", {"refId": "b1"}, "zh"],
    before: "选择包含 312 mg/dL 的范围。该数值高于 301 且未超过 350，因此医嘱剂量为 8 单位。",
    after: "选择包含 312 mg/dL 的范围。该数值落在 301–350 mg/dL 的区间内（含两端），因此医嘱剂量为 8 单位。",
    note: "#180 review M8 (Luke): 301-350 range is inclusive; reviewer wording.",
  }),
  setValue({
    id: "vit_gpt_2026_07_02_t01_002",
    path: ["stem", "zh"],
    before: "成人患者 开腹结肠切除术 后 4 小时说：“我觉得很虚弱。”敷料上只有少量渗液阴影。护士查看生命体征趋势。护士应采取哪些措施？选择所有适用项。",
    after: "一名成人在开腹结肠切除术后 4 小时说：‘我觉得很虚弱。’敷料上只有少量渗液痕迹。护士查看生命体征趋势。护士应采取哪些措施？请选择所有适用项。",
    note: "#180 review M10 (Luke): complete natural ZH, reviewer wording.",
  }),
  setValue({
    id: "vit_gpt_2026_07_02_t01_002",
    path: ["rationale", "byChoice", {"refId": "D"}, "zh"],
    before: "疼痛可能让 脉搏 上升，但不能解释趋势中 MAP 下降和 脉压 变窄。",
    after: "疼痛可使脉搏加快，但无法解释趋势中平均动脉压下降和脉压变窄。",
    note: "#180 review M10 (Luke): complete natural ZH, reviewer wording.",
  }),
  setValue({
    id: "vit_gpt_2026_07_02_t01_002",
    path: ["rationale", "byChoice", {"refId": "B"}, "zh"],
    before: "活动可能加重不稳定，并延误对可能 出血 模式的评估。",
    after: "活动可能使病情进一步不稳定，并延误对可能出血的评估。",
    note: "#180 review M10 (Luke): complete natural ZH, reviewer wording.",
  }),
]);
