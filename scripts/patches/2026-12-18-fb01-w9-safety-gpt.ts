// MAINT-2026-12-18-FB01-W9-SAFETY · preconditions from 8d2f0ba7ee3de7c17ca7274add3f7325f4e0962a
// GPT Pro independent Wave 9 adjudication (2026-12-17), items A1-A3 only, exact EN/ZH wording.
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["stem", "en"],
    before: "A conscious client with diabetes is shaky, diaphoretic, and reports feeling weak. Place the nurse's actions in the correct order.",
    after: "An alert adult with diabetes is shaky, sweaty, and weak. The client can swallow safely and is permitted oral intake. A glucose meter is immediately available, and the next meal is several hours away. Order the nursing actions for this episode, which resolves after one treatment.",
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1.",
  }),
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["stem", "zh"],
    before: "一位清醒的糖尿病患者发抖、出汗，并表示感觉虚弱。请将护士行动按正确顺序排列。",
    after: "一名意识清楚的成年糖尿病患者发抖、出汗并感到虚弱。患者能够安全吞咽且允许经口进食。血糖仪就在身边，距离下一餐还有数小时。本次低血糖经一次处理后缓解。请按顺序排列护理措施。",
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1.",
  }),
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["options"],
    before: [{"id": "E", "en": "Provide a snack or meal when glucose improves.", "zh": "血糖改善后提供点心或正餐。"}, {"id": "A", "en": "Notify the provider if symptoms or low glucose persist.", "zh": "如果症状或低血糖持续存在，通知医护提供者。"}, {"id": "C", "en": "Give 15 g of a fast-acting carbohydrate.", "zh": "给予15克速效碳水化合物。"}, {"id": "D", "en": "Recheck the blood glucose in 15 minutes.", "zh": "15分钟后复查血糖。"}, {"id": "B", "en": "Check the capillary blood glucose level.", "zh": "检测指尖血糖。"}],
    after: [{"id": "E", "en": "Offer a snack containing carbohydrate and protein.", "zh": "提供含碳水化合物和蛋白质的点心。"}, {"id": "C", "en": "Give 15 g of fast-acting oral carbohydrate.", "zh": "口服15克速效碳水化合物。"}, {"id": "D", "en": "Recheck blood glucose after 15 minutes. It is 92 mg/dL and symptoms have resolved.", "zh": "15分钟后复查血糖，结果为92 mg/dL，症状已缓解。"}, {"id": "B", "en": "Check capillary blood glucose. The result is 58 mg/dL.", "zh": "检测指尖血糖，结果为58 mg/dL。"}],
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1. Options B-E reworded; option A removed; stored order of the rest kept (E,C,D,B).",
  }),
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["correct"],
    before: ["B", "C", "D", "E", "A"],
    after: ["B", "C", "D", "E"],
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1.",
  }),
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["rationale", "correct", "en"],
    before: "For suspected hypoglycemia in a conscious client, confirm the glucose, give 15 g fast carbohydrate, recheck in 15 minutes, follow with longer-acting food when improved, and escalate if it does not resolve.",
    after: "Confirm hypoglycemia promptly. Give 15 g of fast-acting carbohydrate because swallowing is safe and oral intake is permitted. Recheck after 15 minutes. Once recovered, offer a snack. If glucose remains low, repeat treatment and reassessment and escalate according to protocol.",
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1.",
  }),
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["rationale", "correct", "zh"],
    before: "对清醒患者疑似低血糖时，应先确认血糖，给予15克速效碳水，15分钟后复查，改善后补充较持久的食物；若未缓解则升级处理。",
    after: "立即确认低血糖。患者吞咽安全且允许经口进食，可口服15克速效碳水化合物。15分钟后复查血糖。恢复后提供点心。若血糖仍低，应重复处理及复查，并按流程升级处置。",
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1.",
  }),
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["rationale", "byChoice"],
    before: [{"refId": "A", "en": "Persistent symptoms or continued low glucose require provider notification after initial treatment steps.", "zh": "初步处理后症状或低血糖仍持续时，需要通知医护提供者。"}, {"refId": "B", "en": "Checking glucose confirms the problem and guides treatment.", "zh": "检测血糖可确认问题并指导治疗。"}, {"refId": "C", "en": "A conscious client can safely receive oral fast-acting carbohydrate.", "zh": "清醒患者可安全口服速效碳水化合物。"}, {"refId": "D", "en": "Rechecking after 15 minutes evaluates response to the carbohydrate.", "zh": "15分钟后复查可评价对碳水补充的反应。"}, {"refId": "E", "en": "A snack or meal helps prevent recurrence after the glucose rises.", "zh": "血糖升高后补充点心或正餐有助于预防复发。"}],
    after: [{"refId": "B", "en": "Checking glucose confirms the problem and guides treatment.", "zh": "检测血糖可确认问题并指导治疗。"}, {"refId": "C", "en": "Give 15 g of fast-acting carbohydrate because swallowing is safe and oral intake is permitted.", "zh": "患者吞咽安全且允许经口进食，可口服15克速效碳水化合物。"}, {"refId": "D", "en": "Rechecking after 15 minutes evaluates response to the carbohydrate.", "zh": "15分钟后复查可评价对碳水补充的反应。"}, {"refId": "E", "en": "A snack or meal helps prevent recurrence after the glucose rises.", "zh": "血糖升高后补充点心或正餐有助于预防复发。"}],
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1. Feedback C replaced; feedback A removed.",
  }),
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["testTakingStrategy", "en"],
    before: "For ordered response, stabilize immediate risk first, then reassess, then prevent recurrence and escalate if needed.",
    after: "Base the next action on the repeat glucose and the client's symptoms.",
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1.",
  }),
  setValue({
    id: "or_hypoglycemia_actions_026",
    path: ["testTakingStrategy", "zh"],
    before: "排序题先处理即时风险，再重新评估，然后预防复发，必要时升级处理。",
    after: "根据复查血糖和患者症状决定下一步措施。",
    note: "W9 Pro A3 (ADA hospital hypoglycemia guidance; CDC): single successful trajectory; persistent-hypoglycemia tile A removed. Key B,C,D,E,A -> B,C,D,E; max stays 1.",
  }),
]);
