import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "trad_batchB_14",
    "path": [
      "rationale",
      "byChoice",
      0,
      "zh"
    ],
    "before": "酒精不能杀死 C. diff 孢子。",
    "after": "酒精不能杀死艰难梭菌孢子。"
  }),
  setValue({
    "id": "trad_batchB_14",
    "path": [
      "rationale",
      "byChoice",
      1,
      "zh"
    ],
    "before": "肥皂和水是处理 C. diff 的金标准，因为它可以物理地清除孢子。",
    "after": "用肥皂和水洗手是护理艰难梭菌感染患者时手卫生的金标准，因为搓洗和冲洗可清除孢子。"
  }),
  setValue({
    "id": "trad_batchB_14",
    "path": [
      "rationale",
      "byChoice",
      2,
      "zh"
    ],
    "before": "CHG 是一种防腐剂，但 C. diff 孢子特别需要肥皂和水。",
    "after": "葡萄糖酸氯己定（CHG）是皮肤消毒剂，但清除艰难梭菌孢子需要用肥皂和水洗手。"
  }),
  setValue({
    "id": "trad_batchB_14",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "C. diff 产生的孢子对含酒精的消毒剂具有抵抗力。必须使用肥皂和水进行机械摩擦和冲洗才能从手上清除这些孢子。",
    "after": "艰难梭菌产生的孢子对含酒精的消毒剂具有抵抗力。必须使用肥皂和水进行机械摩擦和冲洗才能从手上清除这些孢子。"
  }),
  setValue({
    "id": "trad_batchB_14",
    "path": [
      "testTakingStrategy",
      "zh"
    ],
    "before": "记住：孢子（C. diff、炭疽）= 肥皂（和水）。",
    "after": "记住：孢子（艰难梭菌、炭疽）= 肥皂（和水）。"
  }),
]);
