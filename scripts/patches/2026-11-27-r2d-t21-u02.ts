import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_case_taco_vs_trali_01",
    "path": [
      "caseStudy",
      "stages",
      2,
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "立即停止输血。更换新输液管，以生理盐水维持静脉通路通畅，速度为KVO。患者取高Fowler体位。给予非再呼吸面罩15 L/min吸氧。通知医嘱者，医嘱者到床旁。按立即医嘱给予呋塞米40 mg IV。通知血库；按流程将剩余血袋、旧输血管、输血后血样和尿样送检。\n\n30分钟后：T 37.1 C，HR 98，BP 152/88，RR 22，非再呼吸面罩下SpO2 94%。患者表示稍好一些，不再那么像被淹死。肺底和中下肺野仍有湿啰音，但范围已缩小。颈静脉怒张减轻。呋塞米后尿量：清黄色尿180 mL。S3仍可闻及但较轻。水肿仍为2+，未继续加重。",
    "after": "立即停止输血。更换新输液管，以生理盐水维持静脉通路通畅，速度为KVO。患者取高坐卧位（高Fowler体位）。给予非再呼吸面罩15 L/min吸氧。已通知诊疗人员，对方随后到达床旁。按医嘱立即静脉给予呋塞米40 mg。通知血库；按流程将剩余血袋、旧输血管、输血后血样和尿样送检。\n\n30分钟后：T 37.1 C，HR 98，BP 152/88，RR 22，非再呼吸面罩下SpO2 94%。患者表示稍好一些，不再那么像被淹死。肺底和中下肺野仍有湿啰音，但范围已缩小。颈静脉怒张减轻。呋塞米后尿量：清黄色尿180 mL。S3仍可闻及但较轻。水肿仍为2+，未继续加重。"
  }),
  setValue({
    "id": "gpt_case_taco_vs_trali_01",
    "path": [
      "caseStudy",
      "questions",
      3,
      "options",
      2,
      "zh"
    ],
    "before": "协助患者取高Fowler体位。",
    "after": "协助患者取高坐卧位。"
  }),
  setValue({
    "id": "gpt_case_taco_vs_trali_01",
    "path": [
      "caseStudy",
      "questions",
      3,
      "rationale",
      "byChoice",
      0,
      "zh"
    ],
    "before": "正确。高Fowler体位有助于降低前负荷，并改善胸廓扩张和呼吸力学。",
    "after": "正确。高坐卧位可降低前负荷，有利于胸廓扩张，并改善呼吸力学。"
  }),
  setValue({
    "id": "gpt_case_taco_vs_trali_01",
    "path": [
      "caseStudy",
      "questions",
      4,
      "matrix",
      "rows",
      1,
      "zh"
    ],
    "before": "协助患者取高Fowler体位。",
    "after": "协助患者取高坐卧位。"
  }),
  setValue({
    "id": "gpt_case_taco_vs_trali_01",
    "path": [
      "caseStudy",
      "questions",
      4,
      "rationale",
      "byChoice",
      1,
      "zh"
    ],
    "before": "高Fowler体位可立即执行，有助于急性肺淤血时改善通气并减少静脉回流负荷。",
    "after": "急性肺淤血时，可立即协助患者取高坐卧位，以改善通气并减轻静脉回流负荷。"
  }),
]);
