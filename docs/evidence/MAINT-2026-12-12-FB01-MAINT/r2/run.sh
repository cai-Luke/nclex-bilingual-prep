D=file:///home/user/nclex-bilingual-prep/dist/index.html
r() { node render-check.mjs $D "$@" 2>&1 | grep -v "^ "; }
KEY="It is recommended that adults age 50 and older" r /tmp/rc/r2 gemini_p1_10 "has never received a pneumococcal vaccine" "从未接种过肺炎球菌疫苗" "whose vaccination history is unknown" "接种史不明"
KEY="The vaccine provides lifelong immunity" r /tmp/rc/r2neg gemini_p1_10
KEY="Take the tablet first thing in the morning" r /tmp/rc/r2 claude_a_mc_alendronate_teaching_49 "at least 30 minutes before any food, other drink, or other medicine" "服药后至少30分钟内不进食" "until after the first food of the day"
KEY="Lie down for 30 minutes" r /tmp/rc/r2neg claude_a_mc_alendronate_teaching_49
KEY="Avoid binge drinking||Keep intake of green leafy||Report any dark, tarry||Use a soft-bristled" r /tmp/rc/r2 gemini_ppt_ngn_2026_06_22_q8 "within the limit the provider advises" "控制在医生建议的范围内" "unless the provider prescribes them" "除非医生开具"
KEY="Avoid binge drinking||Keep intake of green leafy||Take aspirin or ibuprofen||Use a soft-bristled" r /tmp/rc/r2neg gemini_ppt_ngn_2026_06_22_q8
H="Slow, gradual onset over several days — HHS||Kussmaul respirations and fruity breath odor — DKA||Profound mental status changes (stupor or coma) — HHS||Negative or trace urine ketones — HHS||Associated with Type 2 Diabetes and illness/infection — HHS"
LABELS="$H" r /tmp/rc/r2 gemini_d1_09_matrix_hhs_neuro "ketones are absent or only mild" "酮体缺如或仅轻度升高"
LABELS="${H/Negative or trace urine ketones — HHS/Negative or trace urine ketones — DKA}" r /tmp/rc/r2neg gemini_d1_09_matrix_hhs_neuro
S="Seat the client upright at 90 degrees for meals and keep upright after eating as directed. — Supports safe rehabilitation progression||Offer thin water through a straw to encourage independence. — Requires follow-up before implementation||Check for pocketing of food on the weak side of the mouth. — Supports safe rehabilitation progression||Use a gait belt and assistive device during supervised transfer practice. — Supports safe rehabilitation progression||Rush meals to prevent fatigue. — Requires follow-up before implementation"
LABELS="$S" r /tmp/rc/r2 gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10 "花蜜状稠度液体"
LABELS="${S/Rush meals to prevent fatigue. — Requires follow-up before implementation/Rush meals to prevent fatigue. — Supports safe rehabilitation progression}" r /tmp/rc/r2neg gpt_gap_2026_06_12_nonmcq_balanced_b_matrix_stroke_rehab_10
KEY="Atrial Flutter with 4:1" r /tmp/rc/r2 ekg_b2_mc_07 "flutter-wave pattern"
KEY="Atrial Fibrillation" r /tmp/rc/r2neg ekg_b2_mc_07
KEY="Neurogenic shock" r /tmp/rc/r2 vit_07 "does not always rise" "心率并不总是升高" "does not always raise the heart rate"
KEY="Hypovolemic shock" r /tmp/rc/r2neg vit_07
