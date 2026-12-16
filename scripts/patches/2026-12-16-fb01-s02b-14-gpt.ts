// MAINT-2026-12-16-FB01-S02B · gpt · preconditions from 6faa506cd48033fbe71005b49678829ec430a786
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["stem","en"],
    before: "Vancomycin 1 g in 250 mL 0.9% sodium chloride is prescribed to infuse over 90 minutes. At how many mL/hr should the nurse program the pump? Round to the nearest whole mL/hr.",
    after: "An adult is prescribed vancomycin 1 g in 0.9% sodium chloride, final volume 250 mL, to infuse over 120 minutes. At how many mL/hr should the nurse program the pump? Round to the nearest whole mL/hr.",
    note: "Use the prescribed 120-minute infusion and final volume for an exact pump rate.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["stem","zh"],
    before: "医嘱要求在 90 分钟内输完含万古霉素 1 g 的 0.9% 氯化钠溶液 250 mL。护士应将输液泵设为多少 mL/hr？请四舍五入到整数 mL/hr。",
    after: "医嘱为一名成人静脉输注含万古霉素 1 g 的 0.9% 氯化钠溶液，配制后总体积 250 mL，输注时间 120 分钟。护士应将输液泵设为多少 mL/hr？请四舍五入到整数 mL/hr。",
    note: "Use the prescribed 120-minute infusion and final volume for an exact pump rate.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["blanks",{"id":"b1"},"acceptable"],
    before: ["167","167 mL/hr"],
    after: ["125","125 mL/hr"],
    note: "Use the prescribed 120-minute infusion and final volume for an exact pump rate.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["blanks",{"id":"b1"},"numeric","value"],
    before: 167,
    after: 125,
    note: "Use the prescribed 120-minute infusion and final volume for an exact pump rate.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["rationale","correct","en"],
    before: "Ninety minutes is 1.5 hours. Pump rate = 250 mL ÷ 1.5 hr = 166.7 mL/hr, which rounds to 167 mL/hr. The dose in grams is used to verify the medication order, but the pump rate comes from volume divided by time.",
    after: "120 minutes = 2 hours. Pump rate = 250 mL ÷ 2 hr = 125 mL/hr exactly. The dose in grams is used to verify the medication order, but the pump rate comes from volume divided by time.",
    note: "Use the prescribed 120-minute infusion and final volume for an exact pump rate.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["rationale","correct","zh"],
    before: "90 分钟等于 1.5 小时。泵速 = 250 mL ÷ 1.5 hr = 166.7 mL/hr，四舍五入为 167 mL/hr。克数用于核对医嘱，泵速由容量除以时间得出。",
    after: "120 分钟等于 2 小时。泵速 = 250 mL ÷ 2 hr = 125 mL/hr，无需取整。克数用于核对医嘱，泵速由容量除以时间得出。",
    note: "Use the prescribed 120-minute infusion and final volume for an exact pump rate.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["rationale","byChoice",{"refId":"b1"},"en"],
    before: "Convert 90 minutes to 1.5 hours before dividing 250 mL by the infusion time.",
    after: "Convert 120 minutes to 2 hours, then divide the final volume by the infusion time. 250 mL ÷ 2 hr = 125 mL/hr.",
    note: "Use the prescribed 120-minute infusion and final volume for an exact pump rate.",
  }),
  setValue({
    id: "gpt_pharm_easy_medium_2026_06_21_b_fib_vancomycin_rate_02",
    path: ["rationale","byChoice",{"refId":"b1"},"zh"],
    before: "先把 90 分钟换算成 1.5 小时，再用 250 mL 除以输注时间。",
    after: "先将 120 分钟换算为 2 小时，再用配制后总体积除以输注时间。250 mL ÷ 2 hr = 125 mL/hr。",
    note: "Use the prescribed 120-minute infusion and final volume for an exact pump rate.",
  }),
  setValue({
    id: "gpt_fresh_2026_06_22_pharm_05",
    path: ["rationale","correct","zh"],
    before: "误给大剂量速效胰岛素会造成高低血糖风险，即使血糖尚未低于 70 mg/dL 也需要警惕。题干流程支持通知医嘱提供者、启动低血糖监测，并频繁复查床旁血糖。",
    after: "误给大剂量速效胰岛素后，发生低血糖的风险很高，即使血糖尚未低于 70 mg/dL 也需要警惕。题干流程支持通知医嘱提供者、启动低血糖监测，并频繁复查床旁血糖。",
    note: "Match the English risk of hypoglycemia while preserving the protocol.",
  }),
]);
