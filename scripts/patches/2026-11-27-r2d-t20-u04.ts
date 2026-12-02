import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_case_premium_next_case_ipv_safety_planning_06",
    "path": [
      "caseStudy",
      "exhibits",
      1,
      "content",
      "zh"
    ],
    "before": "放射技师按诊所规定请伴侣留在候诊区后，护士单独与患者交谈。患者说：“我的伴侣抓住了我的手腕。以前也发生过，但我还没准备好离开。我的手机和线上门户都会被查。请不要打印太明显的东西。我明天可以在工作时打电话给朋友Maya。”患者否认自杀想法，并表示家中没有武器。",
    "after": "放射技师按诊所规定请伴侣留在候诊区后，护士单独与患者交谈。患者说：“我的伴侣抓住了我的手腕。以前也发生过，但我还没准备好离开。我的手机和线上门户都会被查。请不要打印太明显的东西。我明天可以从工作地点给朋友 Maya 打电话。”患者否认有自杀想法，并表示家中没有武器。"
  }),
]);
