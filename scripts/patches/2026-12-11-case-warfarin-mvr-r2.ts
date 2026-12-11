import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_warfarin_mvr_2026_06_11_01",
    path: ["caseStudy", "stages", {"id": "stage_3_0700"}, "exhibits", {"id": "stage_3_0700_orders"}, "content"],
    before: {"en": "Provider orders: vitamin K 10 mg IV diluted in normal saline over 30 minutes, 4-factor PCC per weight/INR protocol, type and crossmatch 2 units PRBCs, GI and urology consults, and noncontrast head CT.", "zh": "医嘱：维生素 K 10 mg，用生理盐水稀释后静脉输注 30 分钟；按体重和 INR 方案给予四因子 PCC；进行血型鉴定，并为 2 单位浓缩红细胞做交叉配血；请消化科和泌尿科会诊；行无增强头颅 CT。"},
    after: {"en": "Provider orders: vitamin K 10 mg IV diluted in normal saline over 30 minutes, 4-factor PCC per weight/INR protocol, type and crossmatch 2 units PRBCs and transfuse 2 units when available, GI and urology consults, and noncontrast head CT.", "zh": "医嘱：维生素 K 10 mg，用生理盐水稀释后静脉输注 30 分钟；按体重和 INR 方案给予四因子 PCC；进行血型鉴定，为 2 单位浓缩红细胞做交叉配血，备好后输注 2 单位；请消化科和泌尿科会诊；行无增强头颅 CT。"},
    note: "MAINT-2026-12-11-WARF r2 (Neon continuity note): The 0700 order listed only type and crossmatch, yet 1100-1200 shows the second PRBC unit infusing. The order now includes transfusing the 2 units. P5 asks about vitamin K and PCC only; no option concerns transfusion.",
  }),
  setValue({
    id: "gpt_case_warfarin_mvr_2026_06_11_01",
    path: ["caseStudy", "stages", {"id": "stage_3_1200"}, "exhibits", {"id": "stage_3_orders_outcomes"}, "content"],
    before: {"en": "1100-1200: HR 88, BP 114/70. Urine is light pink and clearing. INR is 3.8. Hemoglobin is 9.8 g/dL after 1 unit PRBC, with the second unit infusing. Abdominal tenderness is mild and unchanged. Head CT shows no intracranial hemorrhage. GI and urology evaluations are pending.", "zh": "1100–1200：心率 88 次/分，血压 114/70。尿液呈浅粉红色，正在转清。INR 3.8。输注 1 单位浓缩红细胞后血红蛋白为 9.8 g/dL，第 2 单位正在输注。腹部轻度压痛，无变化。头颅 CT 未见颅内出血。消化科和泌尿科评估尚未完成。"},
    after: {"en": "Medication record: the 0700 IV vitamin K and 4-factor PCC doses are documented as given by 0800. PRBC unit 1 was transfused 0900–1030; unit 2 started at 1100. 1100-1200: HR 88, BP 114/70. Urine is light pink and clearing. INR at 1100, the first INR since the reversal doses, is 3.8. Hemoglobin is 9.8 g/dL after 1 unit PRBC, with the second unit infusing. Abdominal tenderness is mild and unchanged. Head CT shows no intracranial hemorrhage. GI and urology evaluations are pending.", "zh": "用药记录：0700 医嘱的静脉维生素 K 和四因子 PCC 均记录为 0800 前已给予。第 1 单位浓缩红细胞于 0900–1030 输注；第 2 单位于 1100 开始输注。1100–1200：心率 88 次/分，血压 114/70。尿液呈浅粉红色，正在转清。1100 的 INR（逆转用药后首次 INR）为 3.8。输注 1 单位浓缩红细胞后血红蛋白为 9.8 g/dL，第 2 单位正在输注。腹部轻度压痛，无变化。头颅 CT 未见颅内出血。消化科和泌尿科评估尚未完成。"},
    note: "MAINT-2026-12-11-WARF r2 (Neon continuity note): Continuity: adds when the 0700 reversal doses were documented as given (by 0800, no sequence or rate stated), the PRBC timeline, and that the 1100 INR is the first since reversal. Panels unchanged. No P5 action (verification, pump, rate, monitoring) is narrated.",
  }),
]);
