import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_2026_07_03_2114_t2_06_pph_sequence_or",
    path: ["options",4,"zh"],
    before: "按常规流程增加或开始 oxytocin 输注。",
    after: "按既定方案开始输注催产素，或加快现有催产素输注的速度。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_06_pph_sequence_or",
    path: ["rationale","byChoice",2,"zh"],
    before: "常规 oxytocin 流程在子宫按摩开始后帮助子宫收缩。",
    after: "开始按摩子宫后，按既定方案使用催产素有助于子宫收缩。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_06_pph_sequence_or",
    path: ["rationale","correct","zh"],
    before: "这名产后不稳定患者需要立即升级处理并呼叫帮助，随后直接处理 uterine atony：按摩子宫底并按医嘱流程使用 oxytocin。子宫松软且偏右提示膀胱胀满，因此处理膀胱有助于子宫收缩。量化失血和复查应在立即止血措施开始后持续进行。",
    after: "这名产妇病情不稳定，应立即升级处置并呼叫支援，随后按摩子宫底，并按医嘱规定的方案使用催产素，直接处理子宫收缩乏力。子宫松软且偏向右侧提示膀胱充盈，处理膀胱充盈有助于子宫收缩。开始紧急止血后，应持续量化失血量并反复评估。",
  }),
  setValue({
    id: "gpt_2026_07_03_2114_t2_06_pph_sequence_or",
    path: ["stem","zh"],
    before: "一名患者阴道分娩后 1 小时。护士发现子宫松软并偏向右侧，会阴垫湿透，有数个大血块。血压 92/58 mm Hg，脉搏 118 次/分。postpartum hemorrhage 流程包括 oxytocin 输注，以及如有膀胱胀满则行直导尿。请按最佳顺序排列护理措施。",
    after: "一名产妇阴道分娩后 1 小时。护士发现其子宫松软且偏向右侧，会阴垫已湿透，并见数个大血块。血压 92/58 mm Hg，脉搏 118 次/分。产后出血处置方案包括输注催产素，如有膀胱充盈则行一次性导尿。请按最佳顺序排列护理措施。",
  }),
]);
