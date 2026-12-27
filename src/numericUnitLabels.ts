// Chinese display labels for the unit shown beside a numeric fill-in blank.
//
// Display only. The English label is always the stored `numeric.unit` text,
// unchanged, so Chinese display Off looks exactly as before. Nothing here is
// used by grading (see numericUnits.ts for accepted answers).
//
// - Word units get a Chinese label, shown through the same reveal as other
//   bilingual text (On tap: 需要中文; Always: shown).
// - Symbol and abbreviation units (mL, mg/dL, mmHg, %, cm², CCI) read the same
//   in both languages and get no Chinese label, as the bank prompts write them.
// - Units whose Chinese wording needs a reviewer's call are HELD: they keep the
//   English label only until a reviewer picks the wording.

const ZH: Record<string, string> = {
  years: "年",
  hours: "小时",
  hr: "小时",
  h: "小时",
  minutes: "分钟",
  min: "分钟",
  seconds: "秒",
  days: "天",
  tablets: "片",
  "pack-years": "包年",
  points: "分",
  calories: "卡路里",
  grams: "克",
  lb: "磅",
  units: "单位",
  "units/hr": "单位/小时",
  "minutes/week": "分钟/周",
  "hours/week": "小时/周",
  boxes: "盒",
  degrees: "度",
  "time per day": "次/天",
  percent: "百分比",
  "gtt/min": "滴/分钟",
  "gtts/min": "滴/分钟",
  time: "时间",
  unitless: "无单位",
};

// Exact blanks, keyed "<question id>:<blank id>". Display wording only; these
// make no grading or global claim about the unit.
// - Age blanks: the Chinese prompt says 岁 ("从 ___ 岁开始"), so the label matches
//   it. Interval and duration blanks keep 年.
// - doses on dev_pca_lockout_max_demands_01: the prompt counts delivered demand
//   doses (需求剂量次数), so 次. Other doses blanks stay held.
// - %TBSA on burn_fib_tbsa_anterior_mix_01: the prompt's own wording, %体表面积.
const ZH_BY_SLOT: Record<string, string> = {
  "gpt_gap_2026_06_10_b_fib_mammography_screening_06:b1": "岁",
  "gpt_gap_2026_06_10_b_fib_lung_screening_07:b1": "岁",
  "gpt_gap_jun11_fib_colorectal_screening_01:b1": "岁",
  "gpt_gap_jun11_fib_cervical_screening_02:b1": "岁",
  "gpt_gap_jun11_fib_lung_cancer_screening_03:b2": "岁",
  "dev_pca_lockout_max_demands_01:b1": "次",
  "burn_fib_tbsa_anterior_mix_01:b1": "%体表面积",
};

/** Declared units shown in English only because they read the same in Chinese. */
export const SYMBOL_UNITS: ReadonlySet<string> = new Set([
  "mL", "mL/hr", "mL/hour", "mL/day", "mL/min", "mL/kg/hr", "L", "%", "mg", "g/day", "g/dL", "mg/dL",
  "mg/g", "mg/kg/min", "mg/dL/hr", "mEq/L", "mEq/hr", "mEq/L/hr", "mOsm/kg", "cm", "cm²", "kcal",
  "mm Hg", "mmHg", "ms", "breaths/min/L", "MVU", "CCI", "OI", "ABI",
]);

/** Declared units with no general Chinese label; a reviewed exact blank may still have one above. */
export const HELD_UNITS: ReadonlySet<string> = new Set(["doses", "%TBSA"]);

export const ZH_UNIT_LABELS: Readonly<Record<string, string>> = ZH;
export const ZH_UNIT_LABELS_BY_SLOT: Readonly<Record<string, string>> = ZH_BY_SLOT;

/** The label pair for one blank's declared unit. `zh` is absent when none is shown. */
export const numericUnitLabel = (unit: string, slot: string): { en: string; zh?: string } => {
  const zh = ZH_BY_SLOT[slot] ?? ZH[unit];
  return zh === undefined ? { en: unit } : { en: unit, zh };
};

/**
 * Reviewed spelling variants that display the same unit. Everything else must match
 * exactly (after trimming), so dimensions, case-sensitive symbols, prefixes and
 * exponents are never merged: cm² is not cm, µL is not L, ms is not m (FB01 U7 r2).
 */
const SAME_DISPLAY_UNIT: ReadonlyArray<readonly [string, string]> = [
  ["tablet(s)", "tablets"],
  ["Pack-years", "pack-years"],
  ["mm Hg", "mmHg"],
];

/**
 * True when a blank's English prompt only repeats its declared unit (for example
 * prompt "mL/hr" with unit "mL/hr", or "tablet(s)" with "tablets"). The unit is
 * then shown once, as the prompt, instead of again beside the input (FB01 U7).
 * When unsure it returns false, so the unit stays beside the input.
 * Display only; grading never reads it.
 */
export const promptRepeatsUnit = (promptEn: string, unit: string): boolean => {
  const prompt = promptEn.trim();
  const declared = unit.trim();
  if (prompt.length === 0 || declared.length === 0) return false;
  if (prompt === declared) return true;
  return SAME_DISPLAY_UNIT.some(([a, b]) => (prompt === a && declared === b) || (prompt === b && declared === a));
};

/**
 * Accessible name for a numeric/text blank's input: the visible prompt, plus the
 * beside-input unit when one is shown. Chinese is included only in Always mode, so
 * the name stays the same before and after an On tap reveal and never contains the
 * reveal button's caption.
 */
export const blankAccessibleName = (
  blank: { prompt: { en: string; zh?: string } },
  mode: "off" | "on-tap" | "always",
  unitLabel?: { en: string; zh?: string },
): string => {
  const zh = (text?: string) => (mode === "always" && text && text.trim().length > 0 ? ` / ${text.trim()}` : "");
  const prompt = `${blank.prompt.en.trim()}${zh(blank.prompt.zh)}`;
  return unitLabel ? `${prompt} (${unitLabel.en}${zh(unitLabel.zh)})` : prompt;
};
