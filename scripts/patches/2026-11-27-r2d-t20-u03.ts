import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_case_premium_2026_06_10_case04_pressure_injury_rehab",
    "path": [
      "caseStudy",
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "一名54岁不完全性脊髓损伤患者入住住院康复。患者大部分移动依靠轮椅，并报告骶尾部和足跟感觉减退。Braden评分13分。入院时皮肤完整，但坐轮椅3小时后尾骨处出现可压白发红。患者说：“那里不痛，所以我以为没事。”食欲一般，并报告偶尔尿失禁。",
    "after": "一名54岁患者因不完全性脊髓损伤入院接受康复治疗。患者平时主要依靠轮椅活动，自述骶部和足跟感觉减退。Braden评分为13分。入院时，除坐了3小时后尾骨处出现可压白发红外，其余皮肤完好。患者说：“那里不痛，所以我以为没事。”患者食欲一般，自述偶有漏尿。"
  }),
]);
