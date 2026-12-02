import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01",
    "path": [
      "highlight",
      "segments",
      1,
      "zh"
    ],
    "before": "患者有 type 1 diabetes，已呕吐 2 天。",
    "after": "患者患有 1 型糖尿病，已呕吐 2 天。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01",
    "path": [
      "highlight",
      "segments",
      8,
      "zh"
    ],
    "before": "患者说：“我昨天漏打了 insulin。”",
    "after": "患者说：“我昨天漏打了胰岛素。”"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01",
    "path": [
      "rationale",
      "byChoice",
      0,
      "zh"
    ],
    "before": "呕吐和 type 1 diabetes 支持 DKA 背景，但这句话本身没有显示当前灌注衰竭或酸碱失衡已经恶化到最需要立即跟进。",
    "after": "呕吐和 1 型糖尿病与 DKA 的病情背景相符，但仅凭这两点，无法判断患者目前有需要最先处理的灌注衰竭或酸碱失衡。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01",
    "path": [
      "rationale",
      "byChoice",
      3,
      "zh"
    ],
    "before": "32 次/分深大呼吸伴水果味呼气符合 Kussmaul respirations 和明显 metabolic acidosis，因此需要立即跟进。",
    "after": "呼吸深大、频率 32 次/分且呼气有水果味，符合库斯莫尔呼吸和明显代谢性酸中毒的表现，需要立即跟进。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01",
    "path": [
      "rationale",
      "byChoice",
      7,
      "zh"
    ],
    "before": "漏用 insulin 是可能诱因，但这是病史信息，不是当前不稳定的评估发现。",
    "after": "漏用胰岛素可能是诱因，但它属于病史，不能说明患者目前病情不稳定。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "深大快速呼吸并伴水果味呼气提示 metabolic acidosis 引起的 Kussmaul respirations。低血压合并心动过速说明容量不足和灌注不良。pH 7.18、bicarbonate 10 mEq/L 证实明显酸中毒；新出现不易唤醒属于神经状态恶化，需要立即跟进。",
    "after": "呼吸深而快、呼气有水果味，提示代谢性酸中毒引起的代偿性库斯莫尔呼吸。低血压伴心动过速提示容量不足和灌注不良。pH 7.18、碳酸氢盐 10 mEq/L 证实存在明显酸中毒。患者新出现难以唤醒，提示神经系统状况恶化，需要立即跟进。"
  },
  {
    "kind": "setValue",
    "id": "gpt_2026_07_03_2114_t3_dka_highlight_acid_base_01",
    "path": [
      "testTakingStrategy",
      "zh"
    ],
    "before": "做 highlight 题时，要把诊断背景线索和不稳定评估线索分开；选择会改变立即护理优先级的发现。",
    "after": "做标记题时，先区分支持诊断的背景信息和提示病情不稳定的评估发现。选择会改变当前护理优先顺序的发现。"
  }
];

runPatch(ops);
