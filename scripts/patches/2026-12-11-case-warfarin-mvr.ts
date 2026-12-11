import { runPatch, setValue } from "../patch-raw";
runPatch([
setValue({
  "id": "gpt_case_warfarin_mvr_2026_06_11_01",
  "path": [
    "caseStudy",
    "stages"
  ],
  "before": [
    {
      "id": "stage_1_1400",
      "title": {
        "en": "Stage 1: 1030-1400 initial treatment",
        "zh": "阶段 1：1030–1400 初期治疗"
      },
      "exhibits": [
        {
          "id": "stage_1_orders_response",
          "title": {
            "en": "Initial orders and observations",
            "zh": "初期医嘱与观察"
          },
          "content": {
            "en": "Cardiology hospitalist orders: vitamin K 2.5 mg PO once now, INR recheck in 6 hours, 0.9% sodium chloride at 75 mL/hr IV, stool guaiac with the next bowel movement, and neurologic checks every 4 hours.\nStool guaiac at 1300 is negative. Vital signs remain stable at 1400. Gingival oozing has not worsened, and urine remains clear yellow.",
            "zh": "心内科住院医医嘱：立即口服维生素 K 2.5 mg 一次，6 小时后复查 INR，以 75 mL/hr 静脉输注 0.9% 氯化钠，下次排便时查粪便隐血，每 4 小时进行神经系统检查。\n1300 粪便隐血试验阴性。1400 生命体征仍稳定，牙龈渗血未加重，尿液仍清黄。"
          }
        }
      ]
    },
    {
      "id": "stage_2_2200",
      "title": {
        "en": "Stage 2: 1600-2200 follow-up",
        "zh": "阶段 2：1600–2200 随访"
      },
      "exhibits": [
        {
          "id": "stage_2_update",
          "title": {
            "en": "1800-2200 update",
            "zh": "1800-2200 更新"
          },
          "content": {
            "en": "Repeat labs at 1800: INR 4.6, hemoglobin 11.0 g/dL, creatinine 1.3 mg/dL. Vital signs: T 98.6 °F (37.0 °C), HR 84, BP 118/72, RR 16, SpO2 96% on room air. Provider orders: no additional vitamin K now; recheck INR in the morning.\nThe nurse meets with the client and his wife to review home medications and bleeding concerns. At 2000, gingival oozing has stopped, there are no new ecchymoses, urine is clear yellow, and the client is neurologically intact. HR 82, BP 120/74.",
            "zh": "1800 复查：INR 4.6，血红蛋白 11.0 g/dL，肌酐 1.3 mg/dL。生命体征：体温 98.6 °F (37.0 °C)，心率 84 次/分，血压 118/72，呼吸 16 次/分，室内空气 SpO2 96%。医嘱：暂不追加维生素 K，明晨复查 INR。\n护士与患者及其妻子一起回顾家庭用药和出血相关问题。2000 时，牙龈渗血已停止，无新发瘀斑，尿液清黄，神经系统检查未见异常。心率 82 次/分，血压 120/74。"
          }
        }
      ]
    },
    {
      "id": "stage_3_0645",
      "title": {
        "en": "Stage 3: 0500-0645 morning assessment",
        "zh": "阶段 3：0500–0645 晨间评估"
      },
      "exhibits": [
        {
          "id": "stage_3_deterioration",
          "title": {
            "en": "New bleeding and stat labs",
            "zh": "新发出血与急查化验"
          },
          "content": {
            "en": "At 0500, the client reports bright pink urine. Foley bag contains pink to light-red urine without visible clots. Urine output over previous 8 hours: 480 mL.\n0600 vital signs: T 98.8 °F (37.1 °C), HR 98, BP 100/60, RR 20, SpO2 95% on room air. Client reports lightheadedness when sitting up and mild diffuse abdominal discomfort. No headache, confusion, visual changes, or focal neurologic symptoms. Abdomen soft with mild suprapubic and bilateral flank tenderness, no guarding or rebound. Stool guaiac overnight: positive.\n0645 stat labs: INR 6.8, PT 76.2 seconds, hemoglobin 9.2 g/dL, hematocrit 27.6%, platelets 174 ×10³/µL, BUN 42 mg/dL, creatinine 1.5 mg/dL, lactate 2.4 mmol/L. Urinalysis: large blood, RBCs too numerous to count, no bacteria, no casts.",
            "zh": "0500，患者报告尿液呈鲜粉红色。导尿袋内尿液呈粉红至浅红色，无肉眼可见血块。过去8小时尿量480 mL。\n0600生命体征：体温98.8 °F (37.1 °C)，心率98次/分，血压100/60 mmHg，呼吸20次/分，室内空气SpO2 95%。患者诉坐起时头晕，并有轻度弥漫性腹部不适。无头痛、意识混乱、视物改变或局灶性神经症状。腹部软，耻骨上及双侧腰腹部轻压痛，无肌紧张或反跳痛。夜间粪便隐血：阳性。\n0645急查化验：INR 6.8，PT 76.2秒，血红蛋白9.2 g/dL，红细胞压积27.6%，血小板174 ×10³/µL，BUN 42 mg/dL，肌酐1.5 mg/dL，乳酸2.4 mmol/L。尿检：大量血，红细胞多到无法计数，无细菌，无管型。"
          },
          "structuredMeasurements": {
            "panels": [
              {
                "kind": "vitals",
                "columns": [
                  {
                    "id": "vitals_0600",
                    "label": {
                      "en": "0600",
                      "zh": "0600"
                    }
                  }
                ],
                "rows": [
                  {
                    "key": "temp",
                    "label": {
                      "en": "Temperature",
                      "zh": "体温"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "37.1",
                        "unit": "°C"
                      }
                    ]
                  },
                  {
                    "key": "hr",
                    "label": {
                      "en": "Heart rate",
                      "zh": "心率"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "98",
                        "unit": "bpm",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "sbp",
                    "label": {
                      "en": "Systolic BP",
                      "zh": "收缩压"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "100",
                        "unit": "mmHg",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "dbp",
                    "label": {
                      "en": "Diastolic BP",
                      "zh": "舒张压"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "60",
                        "unit": "mmHg",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "rr",
                    "label": {
                      "en": "Respiratory rate",
                      "zh": "呼吸频率"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "20",
                        "unit": "/min"
                      }
                    ]
                  },
                  {
                    "key": "spo2",
                    "label": {
                      "en": "SpO2",
                      "zh": "脉搏血氧饱和度"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "95",
                        "unit": "%"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "labs",
                "columns": [
                  {
                    "id": "labs_0645",
                    "label": {
                      "en": "0645",
                      "zh": "0645"
                    }
                  }
                ],
                "rows": [
                  {
                    "key": "inr",
                    "label": {
                      "en": "INR",
                      "zh": "国际标准化比值"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "6.8",
                        "unit": "(ratio)",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "hemoglobin",
                    "label": {
                      "en": "Hemoglobin",
                      "zh": "血红蛋白"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "9.2",
                        "unit": "g/dL",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "hematocrit",
                    "label": {
                      "en": "Hematocrit",
                      "zh": "血细胞比容"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "27.6",
                        "unit": "%",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "platelets",
                    "label": {
                      "en": "Platelets",
                      "zh": "血小板"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "174,000",
                        "unit": "/uL"
                      }
                    ]
                  },
                  {
                    "key": "bun",
                    "label": {
                      "en": "BUN",
                      "zh": "尿素氮"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "42",
                        "unit": "mg/dL",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "creatinine",
                    "label": {
                      "en": "Creatinine",
                      "zh": "肌酐"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "1.5",
                        "unit": "mg/dL",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "lactate",
                    "label": {
                      "en": "Lactate",
                      "zh": "乳酸"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "2.4",
                        "unit": "mmol/L",
                        "context": "post_intervention"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      "id": "stage_3_1200",
      "title": {
        "en": "Stage 3: 0700-1200 orders and reassessment",
        "zh": "阶段 3：0700–1200 医嘱与再评估"
      },
      "exhibits": [
        {
          "id": "stage_3_orders_outcomes",
          "title": {
            "en": "Provider orders and 1200 findings",
            "zh": "医嘱与 1200 检查结果"
          },
          "content": {
            "en": "Provider orders: vitamin K 10 mg IV diluted in normal saline over 30 minutes, 4-factor PCC per weight/INR protocol, type and crossmatch 2 units PRBCs, GI and urology consults, and noncontrast head CT.\n1100-1200: HR 88, BP 114/70. Urine is light pink and clearing. INR is 3.8. Hemoglobin is 9.8 g/dL after 1 unit PRBC, with the second unit infusing. Abdominal tenderness is mild and unchanged. Head CT shows no intracranial hemorrhage. GI and urology evaluations are pending.",
            "zh": "医嘱：维生素 K 10 mg，用生理盐水稀释后静脉输注 30 分钟；按体重和 INR 方案给予四因子 PCC；进行血型鉴定，并为 2 单位浓缩红细胞做交叉配血；请消化科和泌尿科会诊；行无增强头颅 CT。\n1100–1200：心率 88 次/分，血压 114/70。尿液呈浅粉红色，正在转清。INR 3.8。输注 1 单位浓缩红细胞后血红蛋白为 9.8 g/dL，第 2 单位正在输注。腹部轻度压痛，无变化。头颅 CT 未见颅内出血。消化科和泌尿科评估尚未完成。"
          },
          "structuredMeasurements": {
            "panels": [
              {
                "kind": "vitals",
                "columns": [
                  {
                    "id": "vitals_1100_1200",
                    "label": {
                      "en": "1100–1200",
                      "zh": "1100–1200"
                    }
                  }
                ],
                "rows": [
                  {
                    "key": "hr",
                    "label": {
                      "en": "Heart rate",
                      "zh": "心率"
                    },
                    "values": [
                      {
                        "columnId": "vitals_1100_1200",
                        "value": "88",
                        "unit": "bpm",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "sbp",
                    "label": {
                      "en": "Systolic BP",
                      "zh": "收缩压"
                    },
                    "values": [
                      {
                        "columnId": "vitals_1100_1200",
                        "value": "114",
                        "unit": "mmHg",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "dbp",
                    "label": {
                      "en": "Diastolic BP",
                      "zh": "舒张压"
                    },
                    "values": [
                      {
                        "columnId": "vitals_1100_1200",
                        "value": "70",
                        "unit": "mmHg",
                        "context": "post_intervention"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "labs",
                "columns": [
                  {
                    "id": "labs_1100_1200",
                    "label": {
                      "en": "1100–1200",
                      "zh": "1100–1200"
                    }
                  }
                ],
                "rows": [
                  {
                    "key": "inr",
                    "label": {
                      "en": "INR",
                      "zh": "国际标准化比值"
                    },
                    "values": [
                      {
                        "columnId": "labs_1100_1200",
                        "value": "3.8",
                        "unit": "(ratio)",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "hemoglobin",
                    "label": {
                      "en": "Hemoglobin",
                      "zh": "血红蛋白"
                    },
                    "values": [
                      {
                        "columnId": "labs_1100_1200",
                        "value": "9.8",
                        "unit": "g/dL",
                        "context": "post_intervention"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        }
      ]
    }
  ],
  "after": [
    {
      "id": "stage_1_1400",
      "title": {
        "en": "Stage 1: 1030-1400 initial treatment",
        "zh": "阶段 1：1030–1400 初期治疗"
      },
      "exhibits": [
        {
          "id": "stage_1_orders_response",
          "title": {
            "en": "Initial orders and observations",
            "zh": "初期医嘱与观察"
          },
          "content": {
            "en": "Cardiology hospitalist orders: vitamin K 2.5 mg PO once now, INR recheck in 6 hours, 0.9% sodium chloride at 75 mL/hr IV, stool guaiac with the next bowel movement, and neurologic checks every 4 hours.\nStool guaiac at 1300 is negative. Vital signs remain stable at 1400. Gingival oozing has not worsened, and urine remains clear yellow.",
            "zh": "心内科住院医医嘱：立即口服维生素 K 2.5 mg 一次，6 小时后复查 INR，以 75 mL/hr 静脉输注 0.9% 氯化钠，下次排便时查粪便隐血，每 4 小时进行神经系统检查。\n1300 粪便隐血试验阴性。1400 生命体征仍稳定，牙龈渗血未加重，尿液仍清黄。"
          }
        }
      ]
    },
    {
      "id": "stage_2_2200",
      "title": {
        "en": "Stage 2: 1600-2200 follow-up",
        "zh": "阶段 2：1600–2200 随访"
      },
      "exhibits": [
        {
          "id": "stage_2_update",
          "title": {
            "en": "1800-2200 update",
            "zh": "1800-2200 更新"
          },
          "content": {
            "en": "Repeat labs at 1800: INR 4.6, hemoglobin 11.0 g/dL, creatinine 1.3 mg/dL. Vital signs: T 98.6 °F (37.0 °C), HR 84, BP 118/72, RR 16, SpO2 96% on room air. Provider orders: no additional vitamin K now; recheck INR in the morning.\nThe nurse meets with the client and his wife to review home medications and bleeding concerns. At 2000, gingival oozing has stopped, there are no new ecchymoses, urine is clear yellow, and the client is neurologically intact. HR 82, BP 120/74.",
            "zh": "1800 复查：INR 4.6，血红蛋白 11.0 g/dL，肌酐 1.3 mg/dL。生命体征：体温 98.6 °F (37.0 °C)，心率 84 次/分，血压 118/72，呼吸 16 次/分，室内空气 SpO2 96%。医嘱：暂不追加维生素 K，明晨复查 INR。\n护士与患者及其妻子一起回顾家庭用药和出血相关问题。2000 时，牙龈渗血已停止，无新发瘀斑，尿液清黄，神经系统检查未见异常。心率 82 次/分，血压 120/74。"
          }
        }
      ]
    },
    {
      "id": "stage_3_0645",
      "title": {
        "en": "Stage 3: 0500-0645 morning assessment",
        "zh": "阶段 3：0500–0645 晨间评估"
      },
      "exhibits": [
        {
          "id": "stage_3_deterioration",
          "title": {
            "en": "New bleeding and stat labs",
            "zh": "新发出血与急查化验"
          },
          "content": {
            "en": "At 0500, the client reports bright pink urine. Foley bag contains pink to light-red urine without visible clots. Urine output over previous 8 hours: 480 mL.\n0600 vital signs: T 98.8 °F (37.1 °C), HR 98, BP 100/60, RR 20, SpO2 95% on room air. Client reports lightheadedness when sitting up and mild diffuse abdominal discomfort. No headache, confusion, visual changes, or focal neurologic symptoms. Abdomen soft with mild suprapubic and bilateral flank tenderness, no guarding or rebound. Stool guaiac overnight: positive.\n0645 stat labs: INR 6.8, PT 76.2 seconds, hemoglobin 9.2 g/dL, hematocrit 27.6%, platelets 174 ×10³/µL, BUN 42 mg/dL, creatinine 1.5 mg/dL, lactate 2.4 mmol/L. Urinalysis: large blood, RBCs too numerous to count, no bacteria, no casts.",
            "zh": "0500，患者报告尿液呈鲜粉红色。导尿袋内尿液呈粉红至浅红色，无肉眼可见血块。过去8小时尿量480 mL。\n0600生命体征：体温98.8 °F (37.1 °C)，心率98次/分，血压100/60 mmHg，呼吸20次/分，室内空气SpO2 95%。患者诉坐起时头晕，并有轻度弥漫性腹部不适。无头痛、意识混乱、视物改变或局灶性神经症状。腹部软，耻骨上及双侧腰腹部轻压痛，无肌紧张或反跳痛。夜间粪便隐血：阳性。\n0645急查化验：INR 6.8，PT 76.2秒，血红蛋白9.2 g/dL，红细胞压积27.6%，血小板174 ×10³/µL，BUN 42 mg/dL，肌酐1.5 mg/dL，乳酸2.4 mmol/L。尿检：大量血，红细胞多到无法计数，无细菌，无管型。"
          },
          "structuredMeasurements": {
            "panels": [
              {
                "kind": "vitals",
                "columns": [
                  {
                    "id": "vitals_0600",
                    "label": {
                      "en": "0600",
                      "zh": "0600"
                    }
                  }
                ],
                "rows": [
                  {
                    "key": "temp",
                    "label": {
                      "en": "Temperature",
                      "zh": "体温"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "37.1",
                        "unit": "°C"
                      }
                    ]
                  },
                  {
                    "key": "hr",
                    "label": {
                      "en": "Heart rate",
                      "zh": "心率"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "98",
                        "unit": "bpm",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "sbp",
                    "label": {
                      "en": "Systolic BP",
                      "zh": "收缩压"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "100",
                        "unit": "mmHg",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "dbp",
                    "label": {
                      "en": "Diastolic BP",
                      "zh": "舒张压"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "60",
                        "unit": "mmHg",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "rr",
                    "label": {
                      "en": "Respiratory rate",
                      "zh": "呼吸频率"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "20",
                        "unit": "/min"
                      }
                    ]
                  },
                  {
                    "key": "spo2",
                    "label": {
                      "en": "SpO2",
                      "zh": "脉搏血氧饱和度"
                    },
                    "values": [
                      {
                        "columnId": "vitals_0600",
                        "value": "95",
                        "unit": "%"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "labs",
                "columns": [
                  {
                    "id": "labs_0645",
                    "label": {
                      "en": "0645",
                      "zh": "0645"
                    }
                  }
                ],
                "rows": [
                  {
                    "key": "inr",
                    "label": {
                      "en": "INR",
                      "zh": "国际标准化比值"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "6.8",
                        "unit": "(ratio)",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "hemoglobin",
                    "label": {
                      "en": "Hemoglobin",
                      "zh": "血红蛋白"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "9.2",
                        "unit": "g/dL",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "hematocrit",
                    "label": {
                      "en": "Hematocrit",
                      "zh": "血细胞比容"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "27.6",
                        "unit": "%",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "platelets",
                    "label": {
                      "en": "Platelets",
                      "zh": "血小板"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "174,000",
                        "unit": "/uL"
                      }
                    ]
                  },
                  {
                    "key": "bun",
                    "label": {
                      "en": "BUN",
                      "zh": "尿素氮"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "42",
                        "unit": "mg/dL",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "creatinine",
                    "label": {
                      "en": "Creatinine",
                      "zh": "肌酐"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "1.5",
                        "unit": "mg/dL",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "lactate",
                    "label": {
                      "en": "Lactate",
                      "zh": "乳酸"
                    },
                    "values": [
                      {
                        "columnId": "labs_0645",
                        "value": "2.4",
                        "unit": "mmol/L",
                        "context": "post_intervention"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      "id": "stage_3_0700",
      "title": {
        "en": "Stage 3: 0700 orders",
        "zh": "阶段 3：0700 医嘱"
      },
      "exhibits": [
        {
          "id": "stage_3_0700_orders",
          "title": {
            "en": "0700 provider orders",
            "zh": "0700 医生医嘱"
          },
          "content": {
            "en": "Provider orders: vitamin K 10 mg IV diluted in normal saline over 30 minutes, 4-factor PCC per weight/INR protocol, type and crossmatch 2 units PRBCs, GI and urology consults, and noncontrast head CT.",
            "zh": "医嘱：维生素 K 10 mg，用生理盐水稀释后静脉输注 30 分钟；按体重和 INR 方案给予四因子 PCC；进行血型鉴定，并为 2 单位浓缩红细胞做交叉配血；请消化科和泌尿科会诊；行无增强头颅 CT。"
          }
        }
      ]
    },
    {
      "id": "stage_3_1200",
      "title": {
        "en": "Stage 3: 1100–1200 reassessment",
        "zh": "阶段 3：1100–1200 再评估"
      },
      "exhibits": [
        {
          "id": "stage_3_orders_outcomes",
          "title": {
            "en": "1100–1200 findings",
            "zh": "1100–1200 检查结果"
          },
          "content": {
            "en": "1100-1200: HR 88, BP 114/70. Urine is light pink and clearing. INR is 3.8. Hemoglobin is 9.8 g/dL after 1 unit PRBC, with the second unit infusing. Abdominal tenderness is mild and unchanged. Head CT shows no intracranial hemorrhage. GI and urology evaluations are pending.",
            "zh": "1100–1200：心率 88 次/分，血压 114/70。尿液呈浅粉红色，正在转清。INR 3.8。输注 1 单位浓缩红细胞后血红蛋白为 9.8 g/dL，第 2 单位正在输注。腹部轻度压痛，无变化。头颅 CT 未见颅内出血。消化科和泌尿科评估尚未完成。"
          },
          "structuredMeasurements": {
            "panels": [
              {
                "kind": "vitals",
                "columns": [
                  {
                    "id": "vitals_1100_1200",
                    "label": {
                      "en": "1100–1200",
                      "zh": "1100–1200"
                    }
                  }
                ],
                "rows": [
                  {
                    "key": "hr",
                    "label": {
                      "en": "Heart rate",
                      "zh": "心率"
                    },
                    "values": [
                      {
                        "columnId": "vitals_1100_1200",
                        "value": "88",
                        "unit": "bpm",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "sbp",
                    "label": {
                      "en": "Systolic BP",
                      "zh": "收缩压"
                    },
                    "values": [
                      {
                        "columnId": "vitals_1100_1200",
                        "value": "114",
                        "unit": "mmHg",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "dbp",
                    "label": {
                      "en": "Diastolic BP",
                      "zh": "舒张压"
                    },
                    "values": [
                      {
                        "columnId": "vitals_1100_1200",
                        "value": "70",
                        "unit": "mmHg",
                        "context": "post_intervention"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "labs",
                "columns": [
                  {
                    "id": "labs_1100_1200",
                    "label": {
                      "en": "1100–1200",
                      "zh": "1100–1200"
                    }
                  }
                ],
                "rows": [
                  {
                    "key": "inr",
                    "label": {
                      "en": "INR",
                      "zh": "国际标准化比值"
                    },
                    "values": [
                      {
                        "columnId": "labs_1100_1200",
                        "value": "3.8",
                        "unit": "(ratio)",
                        "context": "post_intervention"
                      }
                    ]
                  },
                  {
                    "key": "hemoglobin",
                    "label": {
                      "en": "Hemoglobin",
                      "zh": "血红蛋白"
                    },
                    "values": [
                      {
                        "columnId": "labs_1100_1200",
                        "value": "9.8",
                        "unit": "g/dL",
                        "context": "post_intervention"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        }
      ]
    }
  ],
  "note": "MAINT-2026-12-11-WARF #92 whole-array replacement with complete old stages as before; new 0700 orders stage precedes original stage_3_1200 findings. Existing stage/exhibit IDs and structured panels preserved; no nursing reversal-action narration added. ACC 2020 https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2020/07/10/11/26/2020-ACC-Expert-Consensus-Decision-Pathway-on-Bleeding ; phytonadione label https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=226c0a5c-3e04-65a9-01ac-e67aad9a430a ."
}),
setValue({
  "id": "gpt_case_warfarin_mvr_2026_06_11_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_case_warfarin_mvr_2026_06_11_01_q5"
    },
    "answerableAfterStageId"
  ],
  "before": "stage_3_1200",
  "after": "stage_3_0700",
  "note": "MAINT-2026-12-11-WARF #92 P5 now gates on 0700 orders without 1100–1200 outcome data at its own boundary; P6 keeps stage_3_1200. Highest reachable stage remains stage_3_1200; later results can still be reached via P6."
}),
setValue({
  "id": "gpt_case_warfarin_mvr_2026_06_11_01",
  "path": [
    "caseStudy",
    "questions",
    {
      "id": "gpt_case_warfarin_mvr_2026_06_11_01_q1"
    },
    "rationale",
    "correct"
  ],
  "before": {
    "en": "The nurse should hold and clarify a high-risk medication when current objective data show likely harm. INR 5.2 with active mucocutaneous bleeding makes another warfarin dose unsafe; notifying the provider preserves the medication-order chain while preventing iatrogenic worsening. The ED provider held warfarin pending the INR result, and the cardiology hospitalist continued the hold after review.",
    "zh": "当当前客观资料显示用药可能造成伤害时，护士应暂停并澄清高危药物。INR 5.2且有活动性黏膜皮肤出血时，再给华法林不安全；通知医生既维持医嘱流程，又避免医源性加重。 急诊医生先暂停华法林，等待 INR 结果；心内科住院医复核后继续暂停。"
  },
  "after": {
    "en": "The nurse should hold and clarify a high-risk medication when current objective data show likely harm. INR 5.2 with active mucocutaneous bleeding makes another warfarin dose unsafe; notifying the provider preserves the medication-order chain while preventing iatrogenic worsening.",
    "zh": "当当前客观资料显示用药可能造成伤害时，护士应暂停并澄清高危药物。INR 5.2且有活动性黏膜皮肤出血时，再给华法林不安全；通知医生既维持医嘱流程，又避免医源性加重。"
  },
  "note": "MAINT-2026-12-11-WARF #93 removes undocumented ED hold/cardiology continuation rather than adding answer-cueing baseline orders. Baseline objective INR/bleeding and home medication data suffice for P1; P2 naproxen exposure remains baseline. ACC 2020 anticoagulant-related bleeding."
})
]);
