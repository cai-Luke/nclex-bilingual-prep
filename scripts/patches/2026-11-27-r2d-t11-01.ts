import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_gbs_respiratory_compromise_01",
    "path": [
      "caseStudy",
      "exhibits",
      1,
      "content",
      "zh"
    ],
    "before": "体温98.2 °F (36.8 °C)，心率82次/分，血压126/78 mmHg，呼吸16次/分，室内空气SpO2 98%。神志清楚、定向力正常，无急性呼吸窘迫。第II-XII脑神经完整。上肢肌力5/5。下肢肌力：双侧髋屈曲4/5、膝伸展4/5、踝背屈3/5、拇趾伸展3/5。主诉膝以下袜套样感觉异常；轻触觉和针刺觉完整。双侧跟腱和髌腱反射消失；肱二头肌和桡骨膜反射1+。跖反应消失，无阵挛，无躯干感觉平面，直肠张力正常。宽基底步态伴双侧足下垂；Romberg征阳性。双肺清晰、胸廓扩张对称；心律规则。",
    "after": "体温98.2 °F (36.8 °C)，心率82次/分，血压126/78 mmHg，呼吸16次/分，室内空气SpO2 98%。神志清楚、定向力正常，无急性呼吸窘迫。第II-XII脑神经完整。上肢肌力5/5。下肢肌力：双侧髋屈曲4/5、膝伸展4/5、踝背屈3/5、拇趾伸展3/5。主诉膝以下袜套样感觉异常；轻触觉和针刺觉完整。双侧跟腱和髌腱反射消失；肱二头肌反射和肱桡肌反射微弱。跖反应消失，无阵挛，无躯干感觉平面，直肠张力正常。宽基底步态伴双侧足下垂；闭目难立征（Romberg 征）阳性。双肺清晰、胸廓扩张对称；心律规则。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_gbs_respiratory_compromise_01",
    "path": [
      "caseStudy",
      "stages",
      0,
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "神经内科确认格林-巴利综合征，AIDP变异型。医嘱包括IVIG 0.4 g/kg/day IV连续5天、每4小时测FVC和MIP、连续心电监护、依诺肝素和SCD预防DVT、加巴喷丁治疗神经痛、严格记录出入量，以及6小时未排尿时膀胱扫描。第4小时，FVC 3.4 L（40 mL/kg），MIP -58 cmH2O；麻木刺痛到达指尖，握力和腕伸展4+/5。第8小时，FVC 3.1 L（36 mL/kg），MIP -48 cmH2O，单次呼气计数14，室内空气SpO2 97%，RR 18，并出现轻度双侧面瘫。第12小时，FVC 2.6 L（31 mL/kg），MIP -38 cmH2O，单次呼气计数10，RR 20，室内空气SpO2 96%，出现辅助呼吸肌使用、咳嗽变弱，上下肢肌力下降，4小时未排尿后膀胱扫描420 mL。医嘱置入Foley导尿管；因病情趋势通知ICU。",
    "after": "神经内科确认格林-巴利综合征，AIDP变异型。医嘱包括静脉注射免疫球蛋白（IVIG）0.4 g/kg/day，静脉给药，连续5天、每4小时测FVC和MIP、连续心电监护、依诺肝素和SCD预防DVT、加巴喷丁治疗神经痛、严格记录出入量，以及6小时未排尿时膀胱扫描。第4小时，FVC 3.4 L（40 mL/kg），MIP -58 cmH2O；麻木刺痛到达指尖，握力和腕伸展4+/5。第8小时，FVC 3.1 L（36 mL/kg），MIP -48 cmH2O，单次呼气计数14，室内空气SpO2 97%，RR 18，并出现轻度双侧面肌无力。第12小时，FVC 2.6 L（31 mL/kg），MIP -38 cmH2O，单次呼气计数10，RR 20，室内空气SpO2 96%，出现辅助呼吸肌使用、咳嗽变弱，上下肢肌力下降，4小时未排尿后膀胱扫描420 mL。医嘱置入留置导尿管；因病情趋势通知ICU。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_gbs_respiratory_compromise_01",
    "path": [
      "caseStudy",
      "stages",
      1,
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "第16小时，FVC 2.0 L（24 mL/kg），MIP -32 cmH2O。患者焦虑，说话句子变短，称自己像“通过吸管呼吸”，RR 24且浅快，HR 112，30分钟内血压在156/98至98/62之间波动，偶发PVC，面瘫加重，无法将手臂举过头，下肢近端2/5、远端1/5，左侧咽反射消失。因即将发生呼吸衰竭转入ICU。第20小时，FVC 1.6 L（19 mL/kg），MIP -26 cmH2O。患者一次只能说几个词，无法有效咳嗽，出汗，2 L鼻导管下SpO2 93%，HR 118，BP 162/100，RR 28且费力。医生医嘱紧急气管插管。插管顺利后使用辅助控制通气；插管后ABG为pH 7.34、PaCO2 48、PaO2 142、HCO3 25。IVIG按计划继续。",
    "after": "第16小时，FVC 2.0 L（24 mL/kg），MIP -32 cmH2O。患者焦虑，说话句子变短，称自己像“通过吸管呼吸”，RR 24且浅快，HR 112，30分钟内血压在156/98至98/62之间波动，偶发PVC，面肌无力加重，无法将手臂举过头，下肢近端2/5、远端1/5，左侧咽反射消失。因即将发生呼吸衰竭转入ICU。第20小时，FVC 1.6 L（19 mL/kg），MIP -26 cmH2O。患者一次只能说几个词，无法有效咳嗽，出汗，2 L鼻导管下SpO2 93%，HR 118，BP 162/100，RR 28且费力。医生医嘱紧急气管插管。插管顺利后使用辅助控制通气；插管后ABG为pH 7.34、PaCO2 48、PaO2 142、HCO3 25。按计划继续静脉注射免疫球蛋白（IVIG）治疗。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_gbs_respiratory_compromise_01",
    "path": [
      "caseStudy",
      "questions",
      4,
      "options",
      5,
      "zh"
    ],
    "before": "因为患者仍清醒，优先使用BiPAP替代插管。",
    "after": "因患者仍清醒，首选双水平气道正压通气（BiPAP）替代气管插管。"
  },
  {
    "kind": "setValue",
    "id": "gpt_case_gbs_respiratory_compromise_01",
    "path": [
      "caseStudy",
      "questions",
      4,
      "rationale",
      "byChoice",
      2,
      "zh"
    ],
    "before": "错误。BiPAP不能保护气道；在咳嗽和咽反射受损且病情下降时不安全。",
    "after": "错误。双水平气道正压通气（BiPAP）不能保护气道。患者的咳嗽和咽反射受损，病情还在恶化，此时采用这种通气方式不安全。"
  }
];

runPatch(ops);
