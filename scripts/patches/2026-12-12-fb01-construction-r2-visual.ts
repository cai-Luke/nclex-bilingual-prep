import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b4_mc_01",
    path: ["testTakingStrategy"],
    before: {"en": "Find the beat that breaks the pattern on the strip. An early, wide (>0.12 second), bizarre QRS with no preceding P wave, followed by a pause, is a PVC. A PAC has an early P wave and usually a narrow QRS; a PAC conducted with aberrancy can look wide, but its early P wave is still visible.", "zh": "在心律条图中找出打乱规律的那个搏动。提前出现、宽大（>0.12 秒）且畸形的 QRS 波群，前面没有 P 波，随后伴有间歇，即为室性期前收缩（PVC）。房性期前收缩（PAC）有提前出现的 P 波，QRS 通常较窄；伴差异性传导的 PAC 可呈宽 QRS，但仍可见其提前出现的 P 波。"},
    after: {"en": "Find the beat that breaks the pattern on the strip. An early, wide (>0.12 second), bizarre QRS with no preceding P wave, followed by a pause, is a PVC. A PAC has an early P wave and usually a narrow QRS. A PAC conducted with aberrancy can look wide; look for a premature P wave before it, which may be hidden in the preceding T wave.", "zh": "在心律条图中找出打乱规律的那个搏动。提前出现、宽大（>0.12 秒）且畸形的 QRS 波群，前面没有 P 波，随后伴有间歇，即为室性期前收缩（PVC）。房性期前收缩（PAC）有提前出现的 P 波，QRS 通常较窄。伴差异性传导的 PAC 可呈宽 QRS；应寻找其前方提前出现的 P 波，它可能隐藏在前一个 T 波中。"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT r2 PVC strategy (Sol): the aberrant PAC's premature P wave is not always plainly visible; it may be hidden in the preceding T wave.",
  }),
]);
