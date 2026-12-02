import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["options", 3, "zh"],
    before: "留在患者身边，因为 naloxone 作用消退后阿片效应可能再次出现。",
    after: "留在患者身边，因为纳洛酮的药效消退后，阿片类药物的作用可能再次显现。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["options", 4, "zh"],
    before: "等确定具体服用了哪种阿片后再给 naloxone。",
    after: "等弄清患者具体用了哪种阿片类药物后，再给予纳洛酮。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["options", 5, "zh"],
    before: "给予 naloxone 后呼叫急救服务。",
    after: "给予纳洛酮后呼叫急救服务。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["rationale", "byChoice", 2, "zh"],
    before: "需要急救服务，因为 naloxone 作用暂时，过量可能复发。",
    after: "仍需呼叫急救服务，因为纳洛酮的作用是暂时的，阿片过量的表现可能再次出现。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["rationale", "byChoice", 3, "zh"],
    before: "检查有效期有助于备用；但急救时不应为了找更新装置而延误现有 naloxone。",
    after: "平时检查包装上的有效期有助于做好急救准备。紧急情况下，不应为寻找更新的喷雾装置而耽误使用手边的纳洛酮。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["rationale", "byChoice", 4, "zh"],
    before: "不应为了确认具体阿片而延迟 naloxone。",
    after: "不应为了弄清患者具体用了哪种阿片类药物而延误给予纳洛酮。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["rationale", "byChoice", 5, "zh"],
    before: "需要观察，因为阿片作用可能比 naloxone 更持久。",
    after: "需要留在患者身边观察，因为阿片类药物的作用可能比纳洛酮持续得更久。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["rationale", "correct", "zh"],
    before: "Naloxone 用于疑似阿片过量，但仍需急救服务。如果 2 到 3 分钟后反应或呼吸不足，可能需要重复给药；还要持续观察，因为 naloxone 可能先于阿片作用消退。日常检查应查看印刷有效期。等待确认具体阿片或给难以唤醒者口服液体都不安全。",
    after: "疑似阿片过量时可使用纳洛酮，但仍需呼叫急救服务。若 2 到 3 分钟后患者的反应或呼吸仍未充分改善，可能需要再给一剂。应持续观察，因为纳洛酮的作用可能先于阿片类药物消退。平时应检查包装上印刷的有效期。等弄清具体用了哪种阿片类药物才给药，或让难以唤醒的人喝东西，都不安全。",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_a_sata_naloxone_teaching_11",
    path: ["stem", "zh"],
    before: "护士向家属教学如何使用 naloxone 鼻喷剂处理疑似阿片过量。护士应包括哪些指导？选择所有适用项。",
    after: "护士向家属讲解如何使用纳洛酮鼻喷剂应对疑似阿片过量。指导内容应包括哪些？选择所有适用项。",
  }),
]);
