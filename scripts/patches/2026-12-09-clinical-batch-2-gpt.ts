import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_case_gap_2026_06_11_case_pressure_injury_ltc_04",
    path: ["caseStudy", "questions", {"id": "gpt_case_gap_2026_06_11_pressure_ltc_part_1_matrix_risk"}, "rationale", "correct"],
    before: {"en": "Immobility and heel pressure require offloading and repositioning; moisture requires incontinence care and barrier protection; low intake requires nutrition/hydration support; blanchable redness requires pressure relief and monitoring, not staging as an open injury.", "zh": "活动受限和足跟受压需要减压和重新摆位；潮湿需要失禁护理和屏障保护；摄入不足需要营养/水分支持；可褪色红斑需要减压和监测，不应分期为开放性损伤。"},
    after: {"en": "Immobility and heel pressure require offloading and repositioning; moisture requires incontinence care and barrier protection; low intake requires nutrition/hydration support; blanchable redness requires pressure relief and monitoring. Blanchable redness is not staged, because Stage 1 requires intact skin with nonblanchable erythema.", "zh": "活动受限和足跟受压需要减压和重新摆位；潮湿需要失禁护理和屏障保护；摄入不足需要营养/水分支持；可褪色红斑需要减压和监测。可褪色红斑不进行分期，因为1期要求皮肤完整且出现不可褪色红斑。"},
    note: "P3 rationale_error. 'not staging as an open injury' implied it might be Stage 1; blanchable intact redness meets no stage (NPIAP Stage 1 = nonblanchable erythema).",
  }),
]);
