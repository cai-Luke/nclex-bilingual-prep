import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_taco_vs_trali_01",
    path: ["caseStudy","stages",1,"exhibits",0,"content","zh"],
    before: "患者按铃，诉气短并表示怎么都不舒服。她坐直，抓着床栏。生命体征：T 37.2 C，HR 110，BP 168/96，RR 28，室内空气SpO2 89%。新出现双侧湿啰音，从肺底延伸至中肺野，与基线明显不同。可闻及新的S3奔马律。床头45度时可见颈静脉怒张。下肢水肿增至双侧2+凹陷性水肿。面部潮红，但无荨麻疹、风团、血管性水肿或喘鸣。否认瘙痒、喉咙发紧和腹部绞痛。新出现干咳。过去45分钟尿量15 mL。患者说：“我感觉像要被淹死。”",
    after: "患者按铃，诉气短并表示怎么都不舒服。她坐直，抓着床栏。生命体征：T 37.2 C，HR 110，BP 168/96，RR 28，室内空气SpO2 89%。新出现双侧湿啰音，从肺底延伸至中肺野，与基线明显不同。可闻及新的S3奔马律。床头45度时可见颈静脉怒张。下肢水肿增至双侧2+凹陷性水肿。面部潮红，但无荨麻疹、风团、血管性水肿或哮鸣音。否认瘙痒、喉咙发紧和腹部绞痛。新出现干咳。过去45分钟尿量15 mL。患者说：“我感觉像要被淹死。”",
  }),
  setValue({
    id: "gpt_case_taco_vs_trali_01",
    path: ["caseStudy","questions",0,"highlight","segments",11,"zh"],
    before: "患者面部潮红，但无荨麻疹、风团、血管性水肿或喘鸣。",
    after: "患者面部潮红，但无荨麻疹、风团、血管性水肿或哮鸣音。",
  }),
  setValue({
    id: "gpt_case_taco_vs_trali_01",
    path: ["caseStudy","questions",0,"rationale","byChoice",11,"zh"],
    before: "单纯潮红且无风团、瘙痒、血管性水肿或喘鸣，是非特异性表现，不能单独确定急性问题。",
    after: "单纯潮红且无风团、瘙痒、血管性水肿或哮鸣音，是非特异性表现，不能单独确定急性问题。",
  }),
  setValue({
    id: "gpt_case_taco_vs_trali_01",
    path: ["caseStudy","questions",1,"dropdowns",0,"options",0,"zh"],
    before: "血管性水肿、喘鸣、荨麻疹、低血压和喉咙发紧",
    after: "血管性水肿、哮鸣音、荨麻疹、低血压和喉咙发紧",
  }),
]);
