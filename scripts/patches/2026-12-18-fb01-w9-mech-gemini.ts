// MAINT-2026-12-18-FB01-W9-MECH · preconditions from 8d2f0ba7ee3de7c17ca7274add3f7325f4e0962a
// Claude-triaged mechanical fixes from Clanker runs fb01-w9-gagent-s13 and fb01-w9-gptdot-s04. No key changes.
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gemini_c6_05",
    path: ["options", 0, "zh"],
    before: "与其他埃博拉确诊患者共用的半私立病房。",
    after: "与其他埃博拉确诊患者共用的双人病房。",
    note: "s13: semi-private room = shared two-bed room, not privately owned.",
  }),
  setValue({
    id: "gemini_backfill_hl_legal_10",
    path: ["rationale", "correct", "en"],
    before: "The nurse performs three actions that violate legal or ethical nursing guidelines. First, accepting a cash gift (s2) is an ethical boundary violation; nurses must refuse monetary gifts to maintain professional relationships and avoid conflicts of interest. Second, accessing the record of an acquaintance on another unit (s3) without a clinical 'need-to-know' is a direct HIPAA violation of client confidentiality and privacy. Third, delegating the insertion of an indwelling catheter (s5)—which is an invasive sterile procedure requiring clinical judgment—to a UAP violates legal delegation rules, as this task is outside the UAP's legal scope of practice. Witnessing consent (s4) and obtaining verified telephone proxy consent (s6) are compliant, standard legal practices.",
    after: "The nurse performs three actions that violate legal or ethical nursing guidelines. First, accepting a cash gift (H1) is an ethical boundary violation; nurses must refuse monetary gifts to maintain professional relationships and avoid conflicts of interest. Second, accessing the record of an acquaintance on another unit (H2) without a clinical 'need-to-know' is a direct HIPAA violation of client confidentiality and privacy. Third, delegating the insertion of an indwelling catheter (H4)—which is an invasive sterile procedure requiring clinical judgment—to a UAP violates legal delegation rules, as this task is outside the UAP's legal scope of practice. Witnessing consent (H3) and obtaining verified telephone proxy consent (H5) are compliant, standard legal practices.",
    note: "s13: cite displayed H1–H5 markers (selectable segments s2–s6), not internal ids.",
  }),
  setValue({
    id: "gemini_backfill_hl_legal_10",
    path: ["rationale", "correct", "zh"],
    before: "护士执行了三项违反法律或伦理护理指南的行动。首先，接受现金赠礼 (s2) 违反了伦理界限；护士必须拒绝货币性礼物，以维持专业关系并避免利益冲突。其次，在没有临床“工作需要”的情况下访问另一个病房熟人的病历 (s3)，直接违反了 HIPAA 关于患者机密和隐私的规定。第三，将插入留置导尿管 (s5)——这是一种需要临床判断的侵入性无菌操作——分配给 UAP，违反了法律分配规则，因为这项任务超出了 UAP 的法律执业范围。见证同意书签字 (s4) 以及获取核实的电话代理人同意书 (s6) 属于合规、标准的法律实践。",
    after: "护士执行了三项违反法律或伦理护理指南的行动。首先，接受现金赠礼 (H1) 违反了伦理界限；护士必须拒绝货币性礼物，以维持专业关系并避免利益冲突。其次，在没有临床“工作需要”的情况下访问另一个病房熟人的病历 (H2)，直接违反了 HIPAA 关于患者机密和隐私的规定。第三，将插入留置导尿管 (H4)——这是一种需要临床判断的侵入性无菌操作——分配给 UAP，违反了法律分配规则，因为这项任务超出了 UAP 的法律执业范围。见证同意书签字 (H3) 以及获取核实的电话代理人同意书 (H5) 属于合规、标准的法律实践。",
    note: "s13: cite displayed H1–H5 markers (selectable segments s2–s6), not internal ids.",
  }),
  setValue({
    id: "gemini_backfill_hl_cardio_02",
    path: ["rationale", "correct", "en"],
    before: "The client is exhibiting clinical cues indicating retroperitoneal hemorrhage and arterial occlusion, which are severe vascular complications of femoral artery catheterization. Severe flank and back pain (s3) suggest concealed bleeding into the retroperitoneal cavity. Hypotension and tachycardia (s5) indicate hypovolemic shock secondary to internal hemorrhage. A faint pedal pulse and cool extremity on the accessed side (s4) suggest compromised arterial perfusion, potentially due to local thrombosis, arterial occlusion, or a compressing hematoma. A clean, dry dressing (s2) and mild localized groin soreness (s6) are expected post-procedure findings that do not represent active complications.",
    after: "The client is exhibiting clinical cues indicating retroperitoneal hemorrhage and arterial occlusion, which are severe vascular complications of femoral artery catheterization. Severe flank and back pain (H2) suggest concealed bleeding into the retroperitoneal cavity. Hypotension and tachycardia (H4) indicate hypovolemic shock secondary to internal hemorrhage. A faint pedal pulse and cool extremity on the accessed side (H3) suggest compromised arterial perfusion, potentially due to local thrombosis, arterial occlusion, or a compressing hematoma. A clean, dry dressing (H1) and mild localized groin soreness (H5) are expected post-procedure findings that do not represent active complications.",
    note: "s13: cite displayed H1–H5 markers (selectable segments s2–s6), not internal ids.",
  }),
  setValue({
    id: "gemini_backfill_hl_cardio_02",
    path: ["rationale", "correct", "zh"],
    before: "患者表现出提示腹膜后出血和动脉闭塞的临床征象，这些是股动脉导管插入术后的严重血管并发症。严重的侧腹和背部疼痛 (s3) 提示腹膜后腔隐蔽性出血。低血压和心动过速 (s5) 提示继发于内出血的低血容量性休克。穿刺侧足背动脉搏动微弱和肢体发凉 (s4) 提示动脉灌注受损，可能是由于局部血栓形成、动脉闭塞或压迫性血肿引起。干净、干燥的敷料 (s2) 和局限性轻度腹股沟酸痛 (s6) 是术后预期表现，不代表活动性并发症。",
    after: "患者表现出提示腹膜后出血和动脉闭塞的临床征象，这些是股动脉导管插入术后的严重血管并发症。严重的侧腹和背部疼痛 (H2) 提示腹膜后腔隐蔽性出血。低血压和心动过速 (H4) 提示继发于内出血的低血容量性休克。穿刺侧足背动脉搏动微弱和肢体发凉 (H3) 提示动脉灌注受损，可能是由于局部血栓形成、动脉闭塞或压迫性血肿引起。干净、干燥的敷料 (H1) 和局限性轻度腹股沟酸痛 (H5) 是术后预期表现，不代表活动性并发症。",
    note: "s13: cite displayed H1–H5 markers (selectable segments s2–s6), not internal ids.",
  }),
  setValue({
    id: "gemini_jun05_a_matrix_autonomic_dysreflexia_35",
    path: ["rationale", "correct", "zh"],
    before: "在自主神经反射亢进中，损伤水平以下的有害刺激会触发不受抑制的交感神经活动，导致损伤水平以下发生严重的血管收缩、皮肤苍白和鸡皮疙瘩（r1, r4）。大脑监测到高血压并试图通过损伤水平以上的副交感神经活动进行代偿，导致损伤水平以上发生血管扩张（潮红、荒燥、鼻塞、头痛）（r2, r3）。",
    after: "在自主神经反射亢进中，损伤水平以下的有害刺激会触发不受抑制的交感神经活动，导致损伤水平以下发生严重的血管收缩、皮肤苍白和鸡皮疙瘩（r1, r4）。大脑监测到高血压并试图通过损伤水平以上的副交感神经活动进行代偿，导致损伤水平以上发生血管扩张（潮红、出汗、鼻塞、头痛）（r2, r3）。",
    note: "s04 ZH: sweating mistranslated; matches EN, R2 feedback and strategy.",
  }),
  setValue({
    id: "gemini_d4_01",
    path: ["rationale", "byChoice", 3, "en"],
    before: "1.8 mg/dL is slightly low (Normal 1.3-2.1 or 1.5-2.5 depending on lab), but phosphorus is the priority marker.",
    after: "1.8 mg/dL is within the normal range (1.3-2.1 or 1.5-2.5 mg/dL depending on the lab), and phosphorus is the priority marker for refeeding syndrome.",
    note: "s04 internal conflict: 1.8 is inside both stated ranges.",
  }),
  setValue({
    id: "gemini_d4_01",
    path: ["rationale", "byChoice", 3, "zh"],
    before: "1.8 mg/dL 略低（正常为 1.3-2.1 或 1.5-2.5，取决于实验室），但磷是优先关注的指标。",
    after: "1.8 mg/dL 在正常范围内（1.3-2.1 或 1.5-2.5 mg/dL，取决于实验室），磷才是再喂养综合征的优先关注指标。",
    note: "s04 internal conflict (ZH).",
  }),
]);
