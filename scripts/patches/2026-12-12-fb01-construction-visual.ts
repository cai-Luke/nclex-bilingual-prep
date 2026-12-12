import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "ekg_b4_mc_01",
    path: ["stem"],
    before: {"en": "The nurse is observing a client's electrocardiogram (ECG) monitor and notes a normal sinus rhythm interrupted by a single, early, wide, and bizarrely shaped QRS complex (>0.12 seconds) without a preceding P wave. This is followed by a complete compensatory pause. Which rhythm feature should the nurse document?", "zh": "护士正在观察患者的心电图（ECG）监护仪，发现正常的窦性心律中插入了一个提早出现的、宽大且畸形的QRS波群（>0.12秒），之前没有P波。随后是一个完全性代偿间歇。护士应记录哪种心律特征？"},
    after: {"en": "The nurse is observing a client's electrocardiogram (ECG) monitor and sees the rhythm shown. Which rhythm feature should the nurse document?", "zh": "护士正在观察患者的心电图（ECG）监护仪，看到如图所示的心律。护士应记录哪种心律特征？"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT ekg_b4_mc_01: the stem described every PVC feature (early, wide, bizarre QRS, no P wave, compensatory pause), so the strip was decorative. The stem now refers to the strip only. Key unchanged.",
  }),
  setValue({
    id: "ekg_b4_mc_01",
    path: ["testTakingStrategy"],
    before: {"en": "Focus on the descriptors of the ectopic complex: 'wide and bizarrely shaped' and 'QRS > 0.12 seconds' without a P wave. Wide and bizarre complexes always indicate a ventricular origin, making Premature Ventricular Contraction (PVC) the correct answer. PACs have narrow QRS complexes.", "zh": "关注异位波群的描述字眼：“宽大且畸形”和“QRS > 0.12秒”且无P波。宽大畸形的波群总是提示室性起源，这使得室性期前收缩（室早/PVC）成为正确答案。房早具有窄QRS波群。"},
    after: {"en": "Find the beat that breaks the pattern on the strip. An early, wide (>0.12 second), bizarre QRS with no preceding P wave, followed by a pause, is a PVC. A PAC has an early P wave and usually a narrow QRS; a PAC conducted with aberrancy can look wide, but its early P wave is still visible.", "zh": "在心律条图中找出打乱规律的那个搏动。提前出现、宽大（>0.12 秒）且畸形的 QRS 波群，前面没有 P 波，随后伴有间歇，即为室性期前收缩（PVC）。房性期前收缩（PAC）有提前出现的 P 波，QRS 通常较窄；伴差异性传导的 PAC 可呈宽 QRS，但仍可见其提前出现的 P 波。"},
    note: "MAINT-2026-12-12-FB01-CONSTRUCT ekg_b4_mc_01 strategy: refers to the strip; drops 'wide and bizarre complexes always indicate a ventricular origin' (aberrancy; maintenance-batch finding fixed here because the field is rewritten anyway).",
  }),
]);
