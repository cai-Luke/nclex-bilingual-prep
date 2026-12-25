// Reviewed EN/ZH spellings for the units declared on numeric fill-in blanks.
//
// Policy (owner decision 2026-12-24, "Strict + reviewed EN/ZH units"):
// - A numeric answer may carry a unit only if that unit is the blank's declared
//   `numeric.unit`, one of the aliases below for that same declared unit, or a
//   unit the item's own author wrote beside a number in `acceptable`.
// - Aliases are spellings of the same unit. There is no unit conversion, and no
//   alias crosses dimensions (e.g. "calories" is not aliased to "kcal", "units"
//   has no bare "u", minutes and hours stay separate).
// - A few exact blanks take reviewed extras (NUMERIC_SLOT_ALIASES below):
//   dietary Calories on four food-energy items, and 岁 on five age blanks.
// - Keys and aliases are compared after `normalizeUnit`: NFKC, lowercase, and
//   all whitespace removed. So "mL/hr", "ml / hr" and "ML/HR" are one form.
//
// Adding a declared unit to the bank without an entry here is safe: that blank
// accepts its declared unit and its author-listed units only.

export const normalizeUnit = (unit: string): string =>
  unit.normalize("NFKC").toLowerCase().replace(/\s+/g, "");

const ML = ["ml", "milliliter", "milliliters", "millilitre", "millilitres", "毫升"];
const ML_PER_HOUR = [
  "ml/hr", "ml/h", "ml/hour", "mlperhour", "mlperhr", "ml/小时",
  "毫升/小时", "毫升每小时", "毫升/时",
];
const HOURS = ["hours", "hour", "hr", "hrs", "h", "小时", "个小时"];
const MINUTES = ["minutes", "minute", "min", "mins", "分钟"];
const PERCENT = ["%", "percent", "percentage", "百分比"];
const GTT_PER_MIN = [
  "gtt/min", "gtts/min", "drops/min", "drops/minute", "dropsperminute", "gtt/minute", "gtts/minute",
  "滴/分", "滴/分钟", "滴每分钟",
];
const MM_HG = ["mmhg", "mm汞柱", "毫米汞柱"];

const ALIAS_GROUPS: Record<string, readonly string[]> = {
  "ml": ML,
  "ml/hr": ML_PER_HOUR,
  "ml/hour": ML_PER_HOUR,
  "ml/day": ["ml/day", "ml/d", "mlperday", "毫升/天", "毫升/日", "毫升每天"],
  "ml/min": ["ml/min", "ml/minute", "mlperminute", "毫升/分钟", "毫升/分", "毫升每分钟"],
  "ml/kg/hr": ["ml/kg/hr", "ml/kg/h", "ml/kg/hour", "毫升/千克/小时", "毫升/公斤/小时"],
  "l": ["l", "liter", "liters", "litre", "litres", "升"],
  // 岁 is an age, not a duration, so it is added per blank below, never here.
  "years": ["years", "year", "yr", "yrs", "年"],
  "days": ["days", "day", "d", "天", "日"],
  "hours": HOURS,
  "hr": HOURS,
  "h": HOURS,
  "minutes": MINUTES,
  "min": MINUTES,
  "seconds": ["seconds", "second", "sec", "secs", "s", "秒"],
  "ms": ["ms", "millisecond", "milliseconds", "毫秒"],
  "minutes/week": [
    "minutes/week", "min/week", "min/wk", "minutesperweek", "minperweek", "分钟/周", "分钟/每周", "每周分钟",
  ],
  "hours/week": ["hours/week", "hr/week", "hrs/week", "h/week", "hoursperweek", "小时/周", "小时/每周"],
  "tablets": ["tablets", "tablet", "tab", "tabs", "片"],
  "doses": ["doses", "dose", "剂"],
  "boxes": ["boxes", "box", "盒"],
  "time per day": ["timeperday", "timesperday", "times/day", "time/day", "次/天", "次/日", "每天次", "次每天"],
  "units": ["units", "unit", "单位"],
  "units/hr": ["units/hr", "units/h", "units/hour", "unit/hr", "unit/h", "unitsperhour", "单位/小时", "单位每小时"],
  "%": PERCENT,
  "percent": PERCENT,
  "%tbsa": ["%tbsa", "%", "percent", "tbsa%", "%体表面积"],
  "mg": ["mg", "milligram", "milligrams", "毫克"],
  "grams": ["grams", "gram", "g", "克"],
  "g/day": ["g/day", "g/d", "grams/day", "gramsperday", "克/天", "克/日", "克每天"],
  "mg/dl": ["mg/dl", "毫克/分升"],
  "g/dl": ["g/dl", "克/分升"],
  "mg/g": ["mg/g", "毫克/克"],
  "mg/kg/min": ["mg/kg/min", "mg/kg/minute", "毫克/千克/分钟", "毫克/公斤/分钟"],
  "mg/dl/hr": ["mg/dl/hr", "mg/dl/h", "mg/dl/hour", "毫克/分升/小时"],
  "meq/l": ["meq/l", "毫当量/升"],
  "meq/hr": ["meq/hr", "meq/h", "meq/hour", "毫当量/小时"],
  "meq/l/hr": ["meq/l/hr", "meq/l/h", "meq/l/hour", "毫当量/升/小时"],
  "mosm/kg": ["mosm/kg", "毫渗量/千克", "毫渗/千克"],
  "cm": ["cm", "centimeter", "centimeters", "centimetre", "centimetres", "厘米", "公分"],
  "cm²": ["cm²", "cm2", "cm^2", "sqcm", "squarecentimeters", "平方厘米"],
  "lb": ["lb", "lbs", "pound", "pounds", "磅"],
  "kcal": ["kcal", "kilocalorie", "kilocalories", "千卡"],
  "calories": ["calories", "calorie", "cal", "卡路里"],
  "mmhg": MM_HG,
  "mm hg": MM_HG,
  "gtt/min": GTT_PER_MIN,
  "gtts/min": GTT_PER_MIN,
  "breaths/min/l": ["breaths/min/l", "breaths/minute/liter", "breaths/minute/litre", "次/分/升"],
  "pack-years": ["pack-years", "packyears", "pack-year", "packyear", "包年"],
  "points": ["points", "point", "pts", "分"],
  "degrees": ["degrees", "degree", "°", "度"],
  "mvu": ["mvu", "montevideounits"],
  "cci": ["cci"],
  "abi": ["abi"],
  "oi": ["oi"],
};

/** Reviewed alias table, keyed and valued by normalized unit text. */
export const NUMERIC_UNIT_ALIASES: ReadonlyMap<string, ReadonlySet<string>> = new Map(
  Object.entries(ALIAS_GROUPS).map(([unit, aliases]) => [
    normalizeUnit(unit),
    new Set([normalizeUnit(unit), ...aliases.map(normalizeUnit)]),
  ]),
);

// Reviewed extras for exact blanks ("<question id>:<blank id>"), added to that
// blank's declared-unit aliases. Mapped by hand, never inferred from text, and
// never a conversion: each extra names the same quantity as the declared unit.
//
// Dietary Calories: on food-energy items "calories" means the nutrition-label
// Calorie, which is the kilocalorie (FDA Nutrition Facts glossary; USDA
// Nutritive Value of Foods). These four items count food energy, so both
// spellings and the Chinese 千卡/大卡/卡路里 name the same number. The global
// table keeps "calories" and "kcal" apart, and kJ is never accepted.
const DIETARY_CALORIES = [
  "kcal", "kilocalorie", "kilocalories", "calories", "calorie", "cal", "千卡", "大卡", "卡路里",
];
// Ages: 岁 is accepted only where the blank asks for an age (start/stop age).
// Interval and duration blanks (every 2 years, 15 years since quitting) keep 年.
const AGE_YEARS = ["岁", "周岁"];
// PCA demand count: the localized unit label for this one blank is 次 (display
// map in #217), so the label the learner sees must also grade. 次 counts
// demands here; it is not a global alias of "doses".
const PCA_DEMANDS = ["次"];

const SLOT_GROUPS: Record<string, readonly string[]> = {
  "gemini_b5_01:b1": DIETARY_CALORIES,
  "gemini_b5_04:b1": DIETARY_CALORIES,
  "gemini_c4_02:b1": DIETARY_CALORIES,
  "gpt_canonical_fib_calorie_intake_122:b1": DIETARY_CALORIES,
  "gpt_gap_2026_06_10_b_fib_mammography_screening_06:b1": AGE_YEARS,
  "gpt_gap_2026_06_10_b_fib_lung_screening_07:b1": AGE_YEARS,
  "gpt_gap_jun11_fib_colorectal_screening_01:b1": AGE_YEARS,
  "gpt_gap_jun11_fib_cervical_screening_02:b1": AGE_YEARS,
  "gpt_gap_jun11_fib_lung_cancer_screening_03:b2": AGE_YEARS,
  "dev_pca_lockout_max_demands_01:b1": PCA_DEMANDS,
};

/** Reviewed per-blank extras, keyed "<question id>:<blank id>", values normalized. */
export const NUMERIC_SLOT_ALIASES: ReadonlyMap<string, ReadonlySet<string>> = new Map(
  Object.entries(SLOT_GROUPS).map(([slot, aliases]) => [slot, new Set(aliases.map(normalizeUnit))]),
);

/** Declared units that take no suffix at all. */
const UNITLESS = new Set(["unitless", "time"].map(normalizeUnit));

/**
 * Normalized unit suffixes allowed on one blank: its declared unit with the
 * reviewed aliases, any reviewed extras for this exact blank (`slot` is
 * "<question id>:<blank id>"), plus any unit its own `acceptable` list writes
 * beside a number. Author units count even when the declared unit takes no
 * suffix: a "time" blank whose author wrote "1125 hours" accepts "1125.0 hours".
 * A suffix must start with a letter, %, ° or a CJK character and hold no
 * digits, so "1/2", "11:25" and "-45" never become units.
 */
export const allowedUnitSuffixes = (
  declaredUnit: string | undefined,
  acceptable: readonly string[] | undefined,
  numberPattern: RegExp,
  slot?: string,
): Set<string> => {
  const allowed = new Set<string>();
  if (declaredUnit !== undefined) {
    const key = normalizeUnit(declaredUnit);
    if (!UNITLESS.has(key)) {
      allowed.add(key);
      for (const alias of NUMERIC_UNIT_ALIASES.get(key) ?? []) allowed.add(alias);
    }
  }
  for (const extra of (slot && NUMERIC_SLOT_ALIASES.get(slot)) || []) allowed.add(extra);
  for (const entry of acceptable ?? []) {
    const match = numberPattern.exec(entry.normalize("NFKC").trim());
    if (!match) continue;
    const suffix = normalizeUnit(match[2] ?? "");
    if (suffix && /^[\p{L}%°]/u.test(suffix) && !/\d/.test(suffix)) allowed.add(suffix);
  }
  return allowed;
};
