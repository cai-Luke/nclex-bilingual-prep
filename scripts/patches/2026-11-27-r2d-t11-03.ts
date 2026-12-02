import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_major_burn_inhalation_fluid_creep_01",
    "path": [
      "caseStudy",
      "stages",
      0,
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "患者使用非再呼吸面罩给予100%氧气。由于双臂烧伤不适合上肢静脉通路，在双足背静脉建立两条16号外周静脉通路，并开始输注乳酸林格液。按九分法快速评估：烧伤累及整个面部/前头皮、整个前躯干，以及双侧肩至腕的前臂；后躯干、双上臂后侧、双腿和会阴未烧伤。医嘱按常用Parkland估算给予乳酸林格液：4 mL x 体重kg x 烧伤%TBSA；自0600烧伤时间起，前8小时给一半，其余16小时给另一半。尿量目标为0.5至1 mL/kg/hr，即40至80 mL/hr。随后30分钟内，声音嘶哑加重，患者流涎，不用听诊器即可听到吸气性喘鸣，非再呼吸面罩下SpO2为94%，面部和口唇水肿加重。医嘱因即将发生气道阻塞而紧急气管插管；0725插管成功。0640至0740尿量为15 mL深琥珀色尿。",
    "after": "患者使用非再呼吸面罩给予100%氧气。由于双臂烧伤不适合上肢静脉通路，在双足背静脉建立两条16号外周静脉通路，并开始输注乳酸林格液。按九分法快速评估：烧伤累及整个面部/前头皮、整个前躯干，以及双上肢自肩至腕的前侧；后躯干、双上肢后侧、双腿和会阴未烧伤。医嘱按常用烧伤补液估算公式（Parkland 公式）给予乳酸林格液：4 mL x 体重kg x 烧伤%TBSA；自0600烧伤时间起，前8小时给一半，其余16小时给另一半。尿量目标为0.5至1 mL/kg/hr，即40至80 mL/hr。随后30分钟内，声音嘶哑加重，患者流涎，不用听诊器即可听到吸气性喘鸣，非再呼吸面罩下SpO2为94%，面部和口唇水肿加重。医嘱因即将发生气道阻塞而紧急气管插管；0725插管成功。0640至0740尿量为15 mL深琥珀色尿。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_major_burn_inhalation_fluid_creep_01",
    "path": [
      "caseStudy",
      "stages",
      1,
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "患者已插管并镇静。乳酸林格液根据每小时尿量滴定。0800尿量25 mL/hr，护士按方案增加输液速度。1000尿量35 mL/hr，仍低于目标；尿液为深黄色。动脉血气：pH 7.35，PaCO2 36 mmHg，FiO2 1.0下PaO2 210 mmHg，乳酸3.0 mmol/L；COHb降至8%。1200尿量45 mL/hr，尿液为黄色，心率110次/分，血压102/68 mmHg，钾4.6 mEq/L，肌酐1.0 mg/dL，血细胞比容46%，乳酸2.1 mmol/L。烧伤外科确认TBSA为31.5%：前躯干18%，双侧前臂合计9%，前头/面部4.5%。未发现环形烧伤或全层烧伤。1400尿量50 mL/hr，按计算24小时复苏量的前一半应已输注完成。",
    "after": "患者已插管并镇静。乳酸林格液根据每小时尿量滴定。0800尿量25 mL/hr，护士按方案增加输液速度。1000尿量35 mL/hr，仍低于目标；尿液为深黄色。动脉血气：pH 7.35，PaCO2 36 mmHg，FiO2 1.0下PaO2 210 mmHg，乳酸3.0 mmol/L；COHb降至8%。1200尿量45 mL/hr，尿液为黄色，心率110次/分，血压102/68 mmHg，钾4.6 mEq/L，肌酐1.0 mg/dL，血细胞比容46%，乳酸2.1 mmol/L。烧伤外科确认TBSA为31.5%：前躯干18%，双上肢前侧合计9%，前头/面部4.5%。未发现环形烧伤或全层烧伤。1400尿量50 mL/hr，按计算24小时复苏量的前一半应已输注完成。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_major_burn_inhalation_fluid_creep_01",
    "path": [
      "caseStudy",
      "stages",
      2,
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "1600尿量55 mL/hr，心率100次/分，血压112/72 mmHg，血流动力学正在改善。1800时，尿量已连续两小时为120 mL/hr。出现新的双侧肺底湿啰音；面部和眼睑水肿明显加重；四肢也开始水肿。实验室：钠134 mEq/L，钾4.2 mEq/L，肌酐0.9 mg/dL，血细胞比容38%，白蛋白2.1 g/dL。2000尿量仍为110 mL/hr，气道峰压从22升至30 cmH2O，腹围较1400增加4 cm，原本未烧伤的双手紧绷，毛细血管再充盈5秒，桡动脉搏动变弱。烧伤团队指出，已输注量比Parkland分时预期轨迹约高20%。2200在降低输液速度后，尿量为70 mL/hr，气道峰压28 cmH2O，腹围稳定，双手毛细血管再充盈4秒，膀胱压18 mmHg。",
    "after": "1600尿量55 mL/hr，心率100次/分，血压112/72 mmHg，血流动力学正在改善。1800时，尿量已连续两小时为120 mL/hr。出现新的双侧肺底湿啰音；面部和眼睑水肿明显加重；四肢也开始水肿。实验室：钠134 mEq/L，钾4.2 mEq/L，肌酐0.9 mg/dL，血细胞比容38%，白蛋白2.1 g/dL。2000尿量仍为110 mL/hr，气道峰压从22升至30 cmH2O，腹围较1400增加4 cm，原本未烧伤的双手紧绷，毛细血管再充盈5秒，桡动脉搏动变弱。烧伤团队指出，截至该时点，实际输液量比烧伤补液估算公式（Parkland 公式）预计的输液量约高20%。2200在降低输液速度后，尿量为70 mL/hr，气道峰压28 cmH2O，腹围稳定，双手毛细血管再充盈4秒，膀胱压18 mmHg。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_major_burn_inhalation_fluid_creep_01",
    "path": [
      "caseStudy",
      "questions",
      2,
      "rationale",
      "byChoice",
      0,
      "zh"
    ],
    "before": "此空考查病例医嘱中的完整Parkland估算：4 x 80 x 31.5。",
    "after": "此空要求按病例医嘱，用烧伤补液估算公式（Parkland 公式）计算总量：4 × 80 × 31.5。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_major_burn_inhalation_fluid_creep_01",
    "path": [
      "caseStudy",
      "questions",
      2,
      "stem",
      "zh"
    ],
    "before": "医嘱按常用Parkland估算给予乳酸林格液：4 mL x kg x %TBSA，并从0600烧伤时间起前8小时输注一半。患者体重80 kg，烧伤31.5% TBSA，0640到达。请计算24小时总量，以及在根据尿量滴定前从0640至1400的初始计算速度。",
    "after": "医嘱按常用烧伤补液估算公式（Parkland 公式）给予乳酸林格液：4 mL x kg x %TBSA，并从0600烧伤时间起前8小时输注一半。患者体重80 kg，烧伤31.5% TBSA，0640到达。请计算24小时总量，以及在根据尿量滴定前从0640至1400的初始计算速度。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_major_burn_inhalation_fluid_creep_01",
    "path": [
      "caseStudy",
      "questions",
      4,
      "options",
      3,
      "zh"
    ],
    "before": "因为Parkland估算覆盖24小时，所以维持或增加输液。",
    "after": "因为烧伤补液估算公式（Parkland 公式）估计的是 24 小时用量，所以维持或加快输液。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_major_burn_inhalation_fluid_creep_01",
    "path": [
      "caseStudy",
      "questions",
      4,
      "rationale",
      "byChoice",
      3,
      "zh"
    ],
    "before": "Parkland估算不是固定必须输完的量；必须根据临床终点滴定。",
    "after": "烧伤补液估算公式（Parkland 公式）给出的是预计用量。实际输液速度必须根据临床目标调整，无需强求输完固定的量。"
  }
];

runPatch(ops);
