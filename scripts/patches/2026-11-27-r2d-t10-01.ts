import { runPatch, type PatchOp } from "../patch-raw";

const ops: PatchOp[] = [
  {
    "kind": "setValue",
    "id": "gpt_case_acute_hemolytic_transfusion_reaction_01",
    "path": [
      "caseStudy",
      "stages",
      1,
      "exhibits",
      0,
      "content",
      "zh"
    ],
    "before": "医护提供者已在床旁。患者越来越烦躁，诉腰痛加重并有胸闷，说话断续。生命体征：T 102.4 °F (39.1 °C)，HR 132 次/分，BP 82/50 mmHg，RR 28 次/分，鼻导管 4 L/min 下 SpO2 93%。四肢呈花斑，手指和脚趾冰凉，但躯干仍潮红。Foley 导尿：初始引流 20 mL 深葡萄酒色尿，随后 30 分钟仅 10 mL。外周 IV 穿刺处和抽血穿刺处新出现渗血；前胸出现瘀点。\n急查实验室：Hgb 5.8 g/dL，血小板 104 ×10³/µL，K 5.4 mEq/L，肌酐 2.6 mg/dL，总胆红素 4.2 mg/dL，LDH 1,840 U/L，INR 1.8，aPTT 52 秒，纤维蛋白原 140 mg/dL，结合珠蛋白 <10 mg/dL，游离血浆血红蛋白升高。血库要求送回已停止输注的血袋及连接管路、从对侧手臂采集输血反应后血样，以及原输血前标本。",
    "after": "医护提供者已在床旁。患者越来越烦躁，诉腰痛加重并有胸闷，说话断续。生命体征：T 102.4 °F (39.1 °C)，HR 132 次/分，BP 82/50 mmHg，RR 28 次/分，鼻导管 4 L/min 下 SpO2 93%。四肢呈花斑，手指和脚趾冰凉，但躯干仍潮红。留置导尿管引流：最初引出 20 mL 深葡萄酒色尿，随后 30 分钟仅 10 mL。外周 IV 穿刺处和抽血穿刺处新出现渗血；前胸出现瘀点。\n急查实验室：Hgb 5.8 g/dL，血小板 104 ×10³/µL，K 5.4 mEq/L，肌酐 2.6 mg/dL，总胆红素 4.2 mg/dL，LDH 1,840 U/L，INR 1.8，aPTT 52 秒，纤维蛋白原 140 mg/dL，结合珠蛋白 <10 mg/dL，游离血浆血红蛋白升高。血库要求送回已停止输注的血袋及连接管路、从对侧手臂采集输血反应后血样，以及原输血前标本。"
  }
];

runPatch(ops);
