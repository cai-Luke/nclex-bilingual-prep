// MAINT-2026-12-27-FB01-CUE-STEMS · cue-rule stems (s30 Q26/Q31/Q38) and lung screening USPSTF (gpt-canonical)
// Preconditions from 604054b50c32ad17529adc5f7d6183faaca1160a
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_format11a_acute_primary_angle_closure",
    path: ["stem"],
    before: {"en": "A client develops abrupt severe right-eye pain, blurred vision with colored halos, frontal headache, nausea, and vomiting. The right cornea is hazy, the pupil is fixed in a mid-dilated position, and the anterior chamber appears shallow. Visual acuity is markedly reduced and intraocular pressure is 54 mm Hg in the right eye and 16 mm Hg in the left. The emergency ophthalmology plan authorizes immediate pressure-lowering treatment and urgent definitive evaluation. Complete the bow-tie.", "zh": "一名患者突然出现右眼剧痛、视物模糊伴彩色光晕、额部头痛、恶心和呕吐。右侧角膜混浊，瞳孔固定于中度散大位，前房看起来较浅。右眼视力明显下降，眼压为 54 mm Hg；左眼眼压为 16 mm Hg。眼科急诊方案已授权立即降低眼压治疗并进行紧急确定性评估。请完成蝴蝶结题。"},
    after: {"en": "A client develops abrupt severe right-eye pain, blurred vision with colored halos, frontal headache, nausea, and vomiting. The right cornea is hazy, the pupil is fixed in a mid-dilated position, and the anterior chamber appears shallow. Visual acuity is markedly reduced and intraocular pressure is 54 mm Hg in the right eye and 16 mm Hg in the left. An emergency medication order is in place. Complete the bow-tie.", "zh": "一名患者突然出现右眼剧痛、视物模糊伴彩色光晕、额部头痛、恶心和呕吐。右侧角膜混浊，瞳孔固定于中度散大位，前房看起来较浅。右眼视力明显下降，眼压为 54 mm Hg，左眼眼压为 16 mm Hg。已开立急诊用药医嘱。请完成蝴蝶结题。"},
    note: "s30 Q38: Held item #16 (cue rule: a stem may give numbers the learner cannot know, not the tested actions or their order), Luke 2026-12-27; docket v4 T8 / Astra Pro S30 adjudication lane K, via S30-FIELD-MANIFEST-e4161aa.json. Exact EN/ZH.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_fib_lung_screening_07",
    path: ["stem"],
    before: {"en": "The nurse is reviewing lung cancer screening eligibility with an adult who smoked for many years. Complete the eligibility teaching statement for routine low-dose CT screening.", "zh": "护士正在与一名多年吸烟史成人复习肺癌筛查资格。请完成关于常规低剂量CT筛查资格的宣教语句。"},
    after: {"en": "The nurse is reviewing lung cancer screening eligibility with an adult who smoked for many years. Complete the eligibility teaching statement for routine low-dose CT screening under the 2021 U.S. Preventive Services Task Force (USPSTF) recommendation.", "zh": "护士正在与一名多年吸烟史成人复习肺癌筛查资格。请根据美国预防服务工作组（USPSTF）2021 年建议，完成关于常规低剂量 CT 筛查资格的宣教语句。"},
    note: "W10 docket A6, Luke's ruling 2026-12-19 05:23Z (keep the key; name USPSTF in stem and rationale; don't present the quit-years cutoff as universal); covered by Luke's #16 approval 2026-12-27. stem names USPSTF 2021. New wording by Claude; needs non-Claude bilingual review.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_fib_lung_screening_07",
    path: ["rationale", "correct"],
    before: {"en": "Routine annual low-dose CT screening is recommended for adults ages 50 to 80 who have a 20 pack-year smoking history and currently smoke or quit within the past 15 years. Screening decisions should also consider health status and ability to undergo curative treatment.", "zh": "常规每年低剂量CT筛查建议用于50至80岁、有20包年吸烟史且目前仍吸烟或过去15年内戒烟的成人。筛查决定还应考虑健康状况和是否能接受根治性治疗。"},
    after: {"en": "The 2021 USPSTF recommendation is annual low-dose CT screening for adults ages 50 to 80 who have a 20 pack-year smoking history and currently smoke or quit within the past 15 years. Screening decisions should also consider health status and ability to undergo curative treatment. Other guidelines differ: the American Cancer Society (2023) no longer uses a years-since-quitting limit.", "zh": "美国预防服务工作组（USPSTF）2021 年建议：50 至 80 岁、吸烟史达 20 包年且目前仍吸烟或在过去 15 年内戒烟的成人，每年进行低剂量 CT 筛查。筛查决定还应考虑健康状况和是否能接受根治性治疗。其他指南的标准不同：美国癌症协会（2023 年）已不再设定戒烟年限。"},
    note: "W10 docket A6, Luke's ruling 2026-12-19 05:23Z (keep the key; name USPSTF in stem and rationale; don't present the quit-years cutoff as universal); covered by Luke's #16 approval 2026-12-27. rationale names USPSTF and notes the ACS 2023 difference. New wording by Claude; needs non-Claude bilingual review.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_fib_lung_screening_07",
    path: ["rationale", "byChoice", {"refId": "b3"}, "en"],
    before: "Former smokers remain eligible if they quit within the past 15 years.",
    after: "Under the USPSTF criteria, former smokers remain eligible if they quit within the past 15 years.",
    note: "W10 docket A6, Luke's ruling 2026-12-19 05:23Z (keep the key; name USPSTF in stem and rationale; don't present the quit-years cutoff as universal); covered by Luke's #16 approval 2026-12-27.  New wording by Claude; needs non-Claude bilingual review.",
  }),
  setValue({
    id: "gpt_gap_2026_06_10_b_fib_lung_screening_07",
    path: ["rationale", "byChoice", {"refId": "b3"}, "zh"],
    before: "既往吸烟者如果在过去15年内戒烟，仍可能符合筛查条件。",
    after: "按 USPSTF 标准，既往吸烟者如在过去 15 年内戒烟，仍符合筛查条件。",
    note: "W10 docket A6, Luke's ruling 2026-12-19 05:23Z (keep the key; name USPSTF in stem and rationale; don't present the quit-years cutoff as universal); covered by Luke's #16 approval 2026-12-27.  New wording by Claude; needs non-Claude bilingual review.",
  }),
]);
