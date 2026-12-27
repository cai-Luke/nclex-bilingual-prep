import { type VisualError, type VisualKindModule, registerVisual } from "../../registry";
import { type MarSpec } from "./types";
import { renderDocTable, measureDocTable, type DocTableInput, type DocTableRow } from "../../primitives/table";
import { fmt } from "../../primitives/graphPaper";
import { escapeXml } from "../../primitives/escapeXml";

// ---------- deterministic word-wrap helper ----------

/**
 * Estimate the display width of a single Unicode code point in units where
 * an ordinary ASCII character is 1.0. The four conservative classes are:
 * CJK/full-width (2.0), wide ASCII (1.7), ordinary (1.0), and narrow (0.55).
 */
const cpWidth = (cp: number): number => {
  // CJK Unified Ideographs and common CJK blocks
  if (
    (cp >= 0x4e00 && cp <= 0x9fff) ||
    (cp >= 0x3400 && cp <= 0x4dbf) ||
    (cp >= 0xf900 && cp <= 0xfaff) ||
    (cp >= 0x3000 && cp <= 0x303f) ||
    (cp >= 0xff00 && cp <= 0xffef)
  ) return 2.0;
  if ("MW@%#&QO0".includes(String.fromCodePoint(cp))) return 1.7;
  if ("- .,;:!'|ijlI()[]{}".includes(String.fromCodePoint(cp))) return 0.55;
  return 1.0;
};

/**
 * Estimate rendered width from class units. `unitEm` converts an ordinary
 * class unit to em; the 1.7 wide-class weight therefore resolves to 1.054em,
 * deliberately above representative sans-serif widths for W, @, and %.
 */
const estimateWidth = (text: string, fontSize: number, unitEm = 0.62): number => {
  let w = 0;
  for (const ch of text) {
    const cp = ch.codePointAt(0) ?? 0;
    w += cpWidth(cp);
  }
  return w * fontSize * unitEm;
};

/**
 * Split `text` into display lines that each fit within `maxWidth` pixels.
 * Break preferentially at whitespace, then at hyphens (preserving the
 * hyphen), then hard-break single overlong tokens by code point. Never
 * truncates or abbreviates any character.
 */
export const wrapText = (
  text: string,
  maxWidth: number,
  fontSize: number,
  unitEm = 0.62,
): string[] => {
  if (estimateWidth(text, fontSize, unitEm) <= maxWidth) return [text];

  const lines: string[] = [];

  // Tokenise: whitespace-separated words, each word possibly containing hyphens
  const words = text.split(/(\s+)/);

  let current = "";

  const flush = () => {
    if (current.length > 0) {
      lines.push(current);
      current = "";
    }
  };

  const appendFragment = (fragment: string) => {
    // Hard-break a fragment that is itself too long
    if (estimateWidth(fragment, fontSize, unitEm) <= maxWidth) {
      if (current.length === 0) {
        current = fragment;
      } else if (estimateWidth(current + fragment, fontSize, unitEm) <= maxWidth) {
        current += fragment;
      } else {
        flush();
        current = fragment;
      }
      return;
    }
    // Fragment alone exceeds maxWidth — hard-break by code point
    for (const ch of fragment) {
      if (current.length === 0) {
        current = ch;
      } else if (estimateWidth(current + ch, fontSize, unitEm) <= maxWidth) {
        current += ch;
      } else {
        flush();
        current = ch;
      }
    }
  };

  for (const token of words) {
    if (/^\s+$/.test(token)) {
      // Whitespace: only append to current line, never start a new line with it
      if (current.length > 0) {
        if (estimateWidth(current + token, fontSize, unitEm) <= maxWidth) {
          current += token;
        } else {
          flush();
          // discard leading whitespace on a new line
        }
      }
      continue;
    }

    // Non-whitespace token: may contain hyphens which are break opportunities
    const subTokens = token.split(/((?<=-)|(?=-))/);
    // split on hyphen boundary while preserving the hyphen character
    // (lookbehind keeps hyphen at end of preceding piece; lookahead keeps it at start)
    for (const sub of subTokens) {
      if (sub.length === 0) continue;
      appendFragment(sub);
    }
  }

  flush();
  return lines.length > 0 ? lines : [text];
};

// MAR body geometry (§4.3)
const MAR_BODY_FONT_SIZE = 12;
const MAR_BODY_LINE_H = 14;
const MAR_BODY_V_PAD = 7; // above and below the line stack
const MAR_HEADER_FONT_SIZE = 11;
const MAR_HEADER_LINE_H = 13;
const MAR_HEADER_V_PAD = 6;

const marRowHeight = (maxLineCount: number): number =>
  Math.max(28, maxLineCount * MAR_BODY_LINE_H + MAR_BODY_V_PAD * 2);

const marHeaderHeight = (maxLineCount: number): number =>
  Math.max(32, maxLineCount * MAR_HEADER_LINE_H + MAR_HEADER_V_PAD * 2);

/**
 * Compute the MAR canvas width deterministically from the spec.
 * 5.5 = sum of non-time column fractions (2 + 1.5 + 1 + 1).
 * Each fraction unit is 56 SVG units wide.
 * Current promoted corpus (≤5 slots) stays at 600.
 */
export const marCanvasWidth = (timeGridLength: number): number =>
  Math.max(600, Math.round(56 * (5.5 + timeGridLength)));

const MAR_ROUTES = new Set<string>([
  "PO", "IV", "IVPB", "IM", "SubQ", "SL", "PR", "topical", "inhaled", "ophthalmic", "NG",
]);
const MAR_STATUSES = new Set<string>([
  "given", "held", "due", "missed", "late", "not_given",
]);

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const nonEmptyString = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

// ---------- validate ----------

export const validateMar = (spec: MarSpec): VisualError[] => {
  const errs: VisualError[] = [];
  const value = spec as unknown as Record<string, unknown>;

  if (value.kind !== "mar") {
    errs.push({ path: "kind", code: "invalid_kind", message: "must be 'mar'" });
    return errs;
  }

  // timeGrid
  if (!Array.isArray(value.timeGrid) || (value.timeGrid as unknown[]).length === 0) {
    errs.push({ path: "timeGrid", code: "time_grid_empty", message: "must be a non-empty array" });
    return errs;
  }
  const timeGridArr = value.timeGrid as unknown[];
  const timeGridSet = new Set<string>();
  for (let i = 0; i < timeGridArr.length; i++) {
    if (typeof timeGridArr[i] !== "string" || (timeGridArr[i] as string).length === 0) {
      errs.push({ path: `timeGrid[${i}]`, code: "time_grid_empty", message: "must be a non-empty string" });
    } else {
      const t = timeGridArr[i] as string;
      if (timeGridSet.has(t)) {
        errs.push({ path: `timeGrid[${i}]`, code: "time_grid_duplicate", message: `duplicate time slot '${t}'` });
      }
      timeGridSet.add(t);
    }
  }

  // medications
  if (!Array.isArray(value.medications) || (value.medications as unknown[]).length === 0) {
    errs.push({ path: "medications", code: "medications_empty", message: "must have at least one medication" });
    return errs;
  }
  const medsArr = value.medications as unknown[];

  // duplicate medication names (must be checked before per-med loop for keyed_cells safety)
  const seenNames = new Set<string>();
  for (let i = 0; i < medsArr.length; i++) {
    if (!isRecord(medsArr[i])) continue;
    const medName = (medsArr[i] as Record<string, unknown>).name;
    if (typeof medName === "string" && medName.trim().length > 0) {
      if (seenNames.has(medName)) {
        errs.push({ path: `medications[${i}].name`, code: "duplicate_medication_name", message: `duplicate medication name '${medName}'` });
      }
      seenNames.add(medName);
    }
  }

  for (let i = 0; i < medsArr.length; i++) {
    if (!isRecord(medsArr[i])) {
      errs.push({ path: `medications[${i}]`, code: "med_field_missing", message: "must be an object" });
      continue;
    }
    const med = medsArr[i] as Record<string, unknown>;

    if (!nonEmptyString(med.name)) {
      errs.push({ path: `medications[${i}].name`, code: "med_field_missing", message: "must be a non-empty string" });
    }
    if (!nonEmptyString(med.dose)) {
      errs.push({ path: `medications[${i}].dose`, code: "med_field_missing", message: "must be a non-empty string" });
    }
    if (!nonEmptyString(med.frequency)) {
      errs.push({ path: `medications[${i}].frequency`, code: "med_field_missing", message: "must be a non-empty string" });
    }

    if (typeof med.route !== "string" || !MAR_ROUTES.has(med.route)) {
      errs.push({ path: `medications[${i}].route`, code: "invalid_route", message: `'${String(med.route)}' is not a valid MarRoute` });
    }

    if (!Array.isArray(med.administrations)) {
      errs.push({ path: `medications[${i}].administrations`, code: "administrations_invalid", message: "must be an array" });
      continue;
    }

    const seenAdminTimes = new Set<string>();
    const admArr = med.administrations as unknown[];
    for (let j = 0; j < admArr.length; j++) {
      if (!isRecord(admArr[j])) {
        errs.push({ path: `medications[${i}].administrations[${j}]`, code: "administrations_invalid", message: "must be an object" });
        continue;
      }
      const adm = admArr[j] as Record<string, unknown>;

      if (typeof adm.time !== "string" || !timeGridSet.has(adm.time)) {
        errs.push({ path: `medications[${i}].administrations[${j}].time`, code: "admin_time_not_in_grid", message: `'${String(adm.time)}' is not in timeGrid` });
      } else {
        const t = adm.time as string;
        if (seenAdminTimes.has(t)) {
          errs.push({ path: `medications[${i}].administrations[${j}]`, code: "duplicate_administration", message: `duplicate administration at time '${t}'` });
        }
        seenAdminTimes.add(t);
      }

      if (typeof adm.status !== "string" || !MAR_STATUSES.has(adm.status)) {
        errs.push({ path: `medications[${i}].administrations[${j}].status`, code: "invalid_status", message: `'${String(adm.status)}' is not a valid MarStatus` });
      }
    }

    if (med.isHighAlert !== undefined && typeof med.isHighAlert !== "boolean") {
      errs.push({ path: `medications[${i}].isHighAlert`, code: "invalid_high_alert", message: "must be a boolean" });
    }
  }

  if (value.caption !== undefined) {
    if (!isRecord(value.caption) || !nonEmptyString((value.caption as Record<string, unknown>).en)) {
      errs.push({ path: "caption.en", code: "caption_en_required", message: "is required when caption is present" });
    } else if (
      (value.caption as Record<string, unknown>).zh !== undefined &&
      !nonEmptyString((value.caption as Record<string, unknown>).zh)
    ) {
      errs.push({ path: "caption.zh", code: "caption_zh_empty", message: "must be non-empty when present" });
    }
  }

  return errs;
};

// ---------- selfCheck ----------

export const selfCheckMar = (spec: MarSpec, question: unknown): VisualError[] => {
  const errs: VisualError[] = [];

  const meta = isRecord(question) && isRecord((question as Record<string, unknown>).meta)
    ? (question as Record<string, unknown>).meta as Record<string, unknown>
    : null;

  // 1a. Necessity: visual_justification
  if (meta !== null && !nonEmptyString(meta.visual_justification)) {
    errs.push({ path: "meta.visual_justification", code: "self_check_missing_justification", message: "must be present and non-empty" });
  }

  // 1b. Necessity: at least one keyed_cells entry or a non-null keyed_relationship
  if (meta !== null) {
    const keyedCells = Array.isArray(meta.keyed_cells) ? meta.keyed_cells as unknown[] : [];
    const hasKeyedCells = keyedCells.length > 0;
    const hasKeyedRel = typeof meta.keyed_relationship === "string" && meta.keyed_relationship.trim().length > 0;
    if (!hasKeyedCells && !hasKeyedRel) {
      errs.push({ path: "meta", code: "self_check_no_keyed_cue", message: "must declare at least one keyed_cells entry or a non-null keyed_relationship" });
    }
  }

  // 2. Keyed-cell presence: every keyed_cells entry resolves to a real (medication, time) administration
  if (meta !== null && Array.isArray(meta.keyed_cells)) {
    const gridSet = new Set<string>(Array.isArray(spec.timeGrid) ? spec.timeGrid.filter((t): t is string => typeof t === "string") : []);
    const keyedCells = meta.keyed_cells as unknown[];
    for (let i = 0; i < keyedCells.length; i++) {
      const entry = keyedCells[i];
      if (!isRecord(entry)) continue;
      const medName = entry.medication;
      const time = entry.time;
      if (typeof medName !== "string" || typeof time !== "string") continue;

      if (!gridSet.has(time)) {
        errs.push({ path: `meta.keyed_cells[${i}]`, code: "self_check_keyed_cell_absent", message: `time '${time}' is not in timeGrid` });
        continue;
      }
      const med = Array.isArray(spec.medications)
        ? spec.medications.find(m => m.name === medName)
        : undefined;
      if (!med) {
        errs.push({ path: `meta.keyed_cells[${i}]`, code: "self_check_keyed_cell_absent", message: `medication '${medName}' not found in spec` });
        continue;
      }
      const hasAdmin = Array.isArray(med.administrations) && med.administrations.some(a => a.time === time);
      if (!hasAdmin) {
        errs.push({ path: `meta.keyed_cells[${i}]`, code: "self_check_keyed_cell_absent", message: `no administration for '${medName}' at time '${time}'` });
      }
    }
  }

  // 3. Internal consistency echo
  if (Array.isArray(spec.medications) && Array.isArray(spec.timeGrid)) {
    const gridSet = new Set<string>(spec.timeGrid.filter((t): t is string => typeof t === "string"));
    spec.medications.forEach((med, mi) => {
      if (!Array.isArray(med.administrations)) return;
      med.administrations.forEach((adm, ai) => {
        if (typeof adm.time === "string" && !gridSet.has(adm.time)) {
          errs.push({ path: `medications[${mi}].administrations[${ai}].time`, code: "self_check_admin_time_not_in_grid", message: `'${adm.time}' not in timeGrid` });
        }
        if (typeof adm.status === "string" && !MAR_STATUSES.has(adm.status)) {
          errs.push({ path: `medications[${mi}].administrations[${ai}].status`, code: "self_check_invalid_status", message: `'${adm.status}' is not a valid MarStatus` });
        }
      });
    });
  }

  return errs;
};

// ---------- renderSvg ----------

const STATUS_GLYPHS: Record<string, string> = {
  given: "✓",
  held: "H",
  due: "—",
  missed: "×",
  late: "L",
  not_given: "NG",
};

const statusNeedsFlag = (status: string): boolean =>
  status === "held" || status === "missed" || status === "late";

const STATUS_LEGEND_ORDER = ["given", "held", "due", "missed", "late", "not_given"] as const;
const STATUS_LEGEND_LABELS: Record<string, string> = {
  given: "Given",
  held: "Held",
  due: "Due",
  missed: "Missed",
  late: "Late",
  not_given: "Not given",
};
/** FB01 U1: legend band below the table, listing only the glyphs shown. */
export const MAR_LEGEND_HEIGHT = 26;

/** Column widths are allocated in hundredths of a fraction (integers, no float drift). */
const FR_HUNDREDTHS = 100;
const MAR_MAX_GROW_H = 50; // a column grows by at most 0.50 fr

/** Widest whitespace/hyphen piece, using the same pieces wrapText breaks at. */
const longestPieceWidth = (texts: string[], fontSize: number): number => {
  let widest = 0;
  for (const text of texts) {
    for (const word of text.split(/\s+/)) {
      for (const piece of word.split(/((?<=-)|(?=-))/)) {
        if (piece.length > 0) widest = Math.max(widest, estimateWidth(piece, fontSize));
      }
    }
  }
  return widest;
};

export interface MarColumnFractions {
  med: number;
  dose: number;
  rte: number;
  freq: number;
  slot: number;
}

type WrapKey = "med" | "dose" | "freq";
type Hundredths = { med: number; dose: number; rte: number; freq: number; slot: number };
const WRAP_KEYS: readonly WrapKey[] = ["med", "dose", "freq"];
const DONOR_KEYS = ["med", "dose", "rte", "freq"] as const;
const COLUMN_HEADERS = { med: "Medication", dose: "Dose", rte: "Route", freq: "Freq" } as const;

/**
 * FB01 U1 (r2): column fractions for the MAR. Start from the §4.1 defaults
 * (2 / 1.5 / 1 / 1 / 1 per slot). Only when a single word (whitespace/hyphen
 * piece) of a medication, dose or frequency cannot fit its column is width
 * moved to that column from columns with room to spare. Guarantees, checked
 * on the final allocation (otherwise the defaults are kept):
 * - every recipient gets at least its required width, and grows by ≤ 0.50 fr;
 * - no individual cell (each medication, dose and frequency text) wraps onto
 *   more lines than at the default width;
 * - column headers, routes and status glyphs that fit on one line at the
 *   default still fit on one line; a time label that fits on one line at the
 *   default keeps its full width, and a pre-wrapped one gains no lines and
 *   keeps every clock fragment (split at whitespace and hyphens) that was
 *   whole at the default whole (r3/r4);
 * - the route column never donates if any route or its header is already
 *   wider than the default allowance (r3: routes draw as one clipped line);
 * - each recipient takes the first whole-hundredth width, from its longest
 *   word up to default + 0.50, at which its cells and header also pass the
 *   line-count checks (r3), not merely the longest-word width;
 * - the weighted total is exact, so the canvas width never moves.
 * Allocation is in integer hundredths; a slot step counts once per time column.
 */
export const resolveMarColumnFractions = (
  timeGrid: string[],
  medications: MarSpec["medications"],
  frUnit: number,
  pad: number,
): MarColumnFractions => {
  const base: MarColumnFractions = { med: 2, dose: 1.5, rte: 1, freq: 1, slot: 1 };
  const baseH: Hundredths = { med: 200, dose: 150, rte: 100, freq: 100, slot: 100 };
  const meds = Array.isArray(medications) ? medications : [];
  const n = timeGrid.length;
  const inner = (h: number) => (frUnit * h) / FR_HUNDREDTHS - pad;
  const toH = (width: number) => Math.ceil(((width + pad) / frUnit) * FR_HUNDREDTHS - 1e-9);
  const lines = (text: string, h: number, font: number) => wrapText(text, inner(h), font).length;
  const fitsOneLine = (text: string, h: number, font: number) => estimateWidth(text, font) <= inner(h) + 1e-9;

  const texts: Record<WrapKey, string[]> = {
    med: meds.map(m => m.name),
    dose: meds.map(m => m.dose),
    freq: meds.map(m => m.frequency),
  };
  const routes = meds.map(m => m.route);
  const want: Record<WrapKey, number> = {
    med: toH(longestPieceWidth(texts.med, MAR_BODY_FONT_SIZE)),
    dose: toH(longestPieceWidth(texts.dose, MAR_BODY_FONT_SIZE)),
    freq: toH(longestPieceWidth(texts.freq, MAR_BODY_FONT_SIZE)),
  };
  const gap = (key: WrapKey) => want[key] - baseH[key];
  if (WRAP_KEYS.every(key => gap(key) <= 0)) return base;
  // Longer tokens (synthetic stress strings, not clinical words) keep the
  // default layout and hard-break.
  if (WRAP_KEYS.some(key => gap(key) > MAR_MAX_GROW_H)) return base;

  // Default-width facts every allocation must preserve, cell by cell.
  const baseLines: Record<WrapKey, number[]> = {
    med: texts.med.map(t => lines(t, baseH.med, MAR_BODY_FONT_SIZE)),
    dose: texts.dose.map(t => lines(t, baseH.dose, MAR_BODY_FONT_SIZE)),
    freq: texts.freq.map(t => lines(t, baseH.freq, MAR_BODY_FONT_SIZE)),
  };
  const glyphs = Object.values(STATUS_GLYPHS);
  const oneLineAtBase = (text: string, key: keyof Hundredths, font: number) => fitsOneLine(text, baseH[key], font);
  const singleLine: Record<keyof Hundredths, Array<[string, number]>> = {
    med: [[COLUMN_HEADERS.med, MAR_HEADER_FONT_SIZE]],
    dose: [[COLUMN_HEADERS.dose, MAR_HEADER_FONT_SIZE]],
    rte: [[COLUMN_HEADERS.rte, MAR_HEADER_FONT_SIZE], ...routes.map((r): [string, number] => [r, MAR_BODY_FONT_SIZE])],
    freq: [[COLUMN_HEADERS.freq, MAR_HEADER_FONT_SIZE]],
    slot: [
      ...glyphs.map((g): [string, number] => [g, MAR_BODY_FONT_SIZE]),
      ...timeGrid.map((t): [string, number] => [t, MAR_HEADER_FONT_SIZE]),
    ],
  };
  const keepSingle: Record<keyof Hundredths, Array<[string, number]>> = {
    med: singleLine.med.filter(([t, f]) => oneLineAtBase(t, "med", f)),
    dose: singleLine.dose.filter(([t, f]) => oneLineAtBase(t, "dose", f)),
    rte: singleLine.rte.filter(([t, f]) => oneLineAtBase(t, "rte", f)),
    freq: singleLine.freq.filter(([t, f]) => oneLineAtBase(t, "freq", f)),
    slot: singleLine.slot.filter(([t, f]) => oneLineAtBase(t, "slot", f)),
  };
  const timeBaseLines = timeGrid.map(t => lines(t, baseH.slot, MAR_HEADER_FONT_SIZE));
  // r3/r4: clock fragments (pieces between whitespace and hyphens, as wrapText
  // breaks them) that sit whole on one default line must stay whole, so
  // "10:00 AM" and "9:00-10:00" never split inside "10:00".
  const fragments = (text: string) => text.trim().split(/\s+/).flatMap(word => word.split("-")).filter(Boolean);
  const wholeWords = (text: string, h: number) =>
    new Set(wrapText(text, inner(h), MAR_HEADER_FONT_SIZE).flatMap(fragments));
  const timeBaseWhole = timeGrid.map(t => {
    const atBase = wholeWords(t, baseH.slot);
    return fragments(t).filter(piece => atBase.has(piece));
  });
  // r3: a route (or the header) already wider than the default keeps the default width.
  const routeOverflowsAtBase = singleLine.rte.some(([t, f]) => !oneLineAtBase(t, "rte", f));

  const columnOk = (key: keyof Hundredths, h: number): boolean => {
    if (!keepSingle[key].every(([t, f]) => fitsOneLine(t, h, f))) return false;
    if (key === "slot") {
      return timeGrid.every((t, i) => {
        if (lines(t, h, MAR_HEADER_FONT_SIZE) > timeBaseLines[i]) return false;
        const whole = wholeWords(t, h);
        return timeBaseWhole[i].every(word => whole.has(word));
      });
    }
    if (key === "rte") return h >= baseH.rte || !routeOverflowsAtBase;
    return texts[key].every((t, i) => lines(t, h, MAR_BODY_FONT_SIZE) <= baseLines[key][i]);
  };

  // r3: each recipient's target is the first width, from its longest word up
  // to the growth cap, at which its cells and header pass the column checks.
  for (const key of WRAP_KEYS) {
    if (gap(key) <= 0) continue;
    let h = want[key];
    while (h <= baseH[key] + MAR_MAX_GROW_H && !columnOk(key, h)) h += 1;
    if (h > baseH[key] + MAR_MAX_GROW_H) return base;
    want[key] = h;
  }

  // Donor floors: scan down from the default while the column stays safe.
  const floorOf = (key: keyof Hundredths, lowest: number) => {
    let h = baseH[key];
    while (h - 1 >= lowest && columnOk(key, h - 1)) h -= 1;
    return h;
  };
  const isRecipient = (key: keyof Hundredths) => (WRAP_KEYS as readonly string[]).includes(key) && gap(key as WrapKey) > 0;
  const spare: Record<(typeof DONOR_KEYS)[number], number> = { med: 0, dose: 0, rte: 0, freq: 0 };
  for (const key of DONOR_KEYS) {
    if (isRecipient(key)) continue;
    const lowest = key === "rte" ? 1 : Math.max(1, want[key as WrapKey]);
    spare[key] = baseH[key] - floorOf(key, lowest);
  }
  const slotSpare = n > 0 ? baseH.slot - floorOf("slot", 1) : 0; // per slot
  const deficit = WRAP_KEYS.reduce((sum, key) => sum + Math.max(0, gap(key)), 0);
  const nonSlot = DONOR_KEYS.reduce((sum, key) => sum + spare[key], 0);
  const headroom = WRAP_KEYS.reduce((sum, key) => sum + (isRecipient(key) ? MAR_MAX_GROW_H - gap(key) : 0), 0);
  // All or nothing: if the spare room cannot fit every word, keep the default
  // fractions and let wrapText hard-break as before.
  if (nonSlot + slotSpare * n < deficit) return base;

  // How much each slot gives (k hundredths per slot = k * n in total): start
  // from the proportional share, take the nearest k the rest can complete
  // exactly; a small overshoot goes to recipients within their growth cap.
  const total = nonSlot + slotSpare * n;
  const k0 = n > 0 ? Math.round((deficit * (slotSpare * n)) / total / n) : 0;
  const ks = Array.from({ length: slotSpare + 1 }, (_, k) => k).sort((a, b) => Math.abs(a - k0) - Math.abs(b - k0) || a - b);
  let slotTake = -1;
  let fromDonors = 0;
  let extra = 0;
  for (const k of ks) {
    const rest = deficit - k * n;
    if (rest >= 0 && rest <= nonSlot) { slotTake = k; fromDonors = rest; extra = 0; break; }
  }
  if (slotTake < 0) {
    for (const k of ks) {
      const rest = deficit - k * n;
      if (rest < 0 && -rest <= headroom) { slotTake = k; fromDonors = 0; extra = -rest; break; }
    }
  }
  if (slotTake < 0) return base;

  // Split the donor share by spare room (largest remainder, fixed tie order).
  const take: Record<(typeof DONOR_KEYS)[number], number> = { med: 0, dose: 0, rte: 0, freq: 0 };
  if (fromDonors > 0) {
    const exact = DONOR_KEYS.map(key => ({ key, value: (fromDonors * spare[key]) / nonSlot }));
    for (const { key, value } of exact) take[key] = Math.min(spare[key], Math.floor(value));
    let left = fromDonors - DONOR_KEYS.reduce((sum, key) => sum + take[key], 0);
    const order = [...exact].sort((a, b) => (b.value - Math.floor(b.value)) - (a.value - Math.floor(a.value)));
    while (left > 0) {
      const next = order.find(({ key }) => take[key] < spare[key]);
      if (!next) return base;
      take[next.key] += 1;
      left -= 1;
      order.push(order.splice(order.indexOf(next), 1)[0]);
    }
  }
  const result: Hundredths = { ...baseH, slot: baseH.slot - slotTake };
  for (const key of DONOR_KEYS) result[key] -= take[key];
  for (const key of WRAP_KEYS) if (isRecipient(key)) result[key] = want[key];
  for (const key of WRAP_KEYS) {
    if (extra === 0) break;
    if (!isRecipient(key)) continue;
    const add = Math.min(extra, baseH[key] + MAR_MAX_GROW_H - result[key]);
    result[key] += add;
    extra -= add;
  }

  // Verify every guarantee on the final integers; otherwise keep the defaults.
  const sum = (h: Hundredths) => h.med + h.dose + h.rte + h.freq + h.slot * n;
  const ok =
    extra === 0 &&
    sum(result) === sum(baseH) &&
    WRAP_KEYS.every(key => result[key] >= want[key] && result[key] - baseH[key] <= MAR_MAX_GROW_H) &&
    (["med", "dose", "rte", "freq", "slot"] as const).every(key => columnOk(key, result[key]));
  if (!ok) return base;
  return {
    med: result.med / FR_HUNDREDTHS,
    dose: result.dose / FR_HUNDREDTHS,
    rte: result.rte / FR_HUNDREDTHS,
    freq: result.freq / FR_HUNDREDTHS,
    slot: result.slot / FR_HUNDREDTHS,
  };
};

export interface MarTableModel {
  input: DocTableInput;
  width: number;
  height: number;
  /** Statuses present, in legend order (FB01 U1). */
  legendStatuses: string[];
  /** Table height alone; `height` adds the legend band when shown. */
  tableHeight: number;
}

export const buildMarTableModel = (spec: MarSpec): MarTableModel => {
  const timeGrid = Array.isArray(spec.timeGrid) ? spec.timeGrid : [];
  const medications = Array.isArray(spec.medications) ? spec.medications : [];

  // Canvas width: fixed at 600 for ≤5 slots, grows for denser grids (§4.1)
  const canvasWidth = marCanvasWidth(timeGrid.length);

  // Column fractions: med 2fr, dose 1.5fr, route 1fr, freq 1fr, each slot 1fr
  const totalFr = 5.5 + timeGrid.length;
  const frUnit = canvasWidth / totalFr;

  // §4.2 safety factor baked into wrapText default; use inner width (minus 16px padding)
  const CELL_INNER_PAD = 16; // 8 each side

  // FB01 U1: word-boundary wrap. Column fractions start at the §4.1 defaults;
  // only when a single word (whitespace/hyphen piece) cannot fit its column is
  // width moved to it from columns with room to spare. Canvas width and total
  // fractions are unchanged, so MARs whose words already fit render as before.
  const fr = resolveMarColumnFractions(timeGrid, medications, frUnit, CELL_INNER_PAD);

  // Compute column pixel widths for wrapping estimates
  const medWrapW = frUnit * fr.med - CELL_INNER_PAD;
  const doseWrapW = frUnit * fr.dose - CELL_INNER_PAD;
  const freqWrapW = frUnit * fr.freq - CELL_INNER_PAD;

  // Time-label header wrapping: labels may be non-standard strings
  const timeWrapW = frUnit * fr.slot - CELL_INNER_PAD;
  const timeHeaderLinesPerCol = timeGrid.map(t =>
    wrapText(t, timeWrapW, MAR_HEADER_FONT_SIZE),
  );
  const maxTimeHeaderLines = timeHeaderLinesPerCol.reduce(
    (m, ls) => Math.max(m, ls.length), 1,
  );

  // §4.3 header height
  const resolvedHeaderHeight = marHeaderHeight(maxTimeHeaderLines);

  // Build columns list
  const columns: DocTableInput["columns"] = [
    { key: "med", label: "Medication", widthFr: fr.med, align: "left" },
    { key: "dose", label: "Dose", widthFr: fr.dose, align: "left" },
    { key: "rte", label: "Route", widthFr: fr.rte, align: "center" },
    { key: "freq", label: "Freq", widthFr: fr.freq, align: "center" },
    ...timeGrid.map(t => ({ key: `t_${t}`, label: t, widthFr: fr.slot, align: "center" as const })),
  ];

  // Column header lines: static labels for non-time columns, wrapped for time slots
  const columnHeaderLines: (string[] | undefined)[] = [
    undefined, // Medication
    undefined, // Dose
    undefined, // Route
    undefined, // Freq
    ...timeHeaderLinesPerCol,
  ];

  // Build rows with pre-computed display lines
  const rows: DocTableRow[] = medications.map(med => {
    const adminByTime: Record<string, string> = {};
    if (Array.isArray(med.administrations)) {
      for (const adm of med.administrations) {
        if (typeof adm.time === "string" && typeof adm.status === "string") {
          adminByTime[adm.time] = adm.status;
        }
      }
    }

    // Pre-compute wrapped lines for med name, dose, frequency
    const medLines = wrapText(med.name, medWrapW, MAR_BODY_FONT_SIZE);
    const doseLines = wrapText(med.dose, doseWrapW, MAR_BODY_FONT_SIZE);
    const freqLines = wrapText(med.frequency, freqWrapW, MAR_BODY_FONT_SIZE);

    // Row height is driven by the tallest wrapping column (route and status are single-line)
    const maxLines = Math.max(medLines.length, doseLines.length, freqLines.length, 1);
    const resolvedRowHeight = marRowHeight(maxLines);

    const cells: DocTableRow["cells"] = {
      med: med.isHighAlert
        ? { text: med.name, emphasis: "bold", displayLines: medLines }
        : { text: med.name, displayLines: medLines },
      dose: { text: med.dose, displayLines: doseLines },
      rte: med.route,   // single-line center
      freq: { text: med.frequency, displayLines: freqLines },
    };

    for (const t of timeGrid) {
      const status = adminByTime[t];
      if (status !== undefined) {
        cells[`t_${t}`] = {
          text: STATUS_GLYPHS[status] ?? status,
          emphasis: statusNeedsFlag(status) ? "flag" : "normal",
          // status glyphs are single-line, centered; no displayLines needed
        };
      }
    }

    return { cells, rowHeight: resolvedRowHeight };
  });

  const tableInput: DocTableInput = {
    columns,
    rows,
    width: canvasWidth,
    headerHeight: resolvedHeaderHeight,
    containCells: true,
    columnHeaderLines,
  };

  const present = new Set<string>();
  for (const med of medications) {
    if (!Array.isArray(med.administrations)) continue;
    for (const adm of med.administrations) {
      if (typeof adm.status === "string" && timeGrid.includes(adm.time)) present.add(adm.status);
    }
  }
  const legendStatuses = STATUS_LEGEND_ORDER.filter(status => present.has(status));
  const tableHeight = measureDocTable(tableInput);

  return {
    input: tableInput,
    width: canvasWidth,
    height: tableHeight + (legendStatuses.length > 0 ? MAR_LEGEND_HEIGHT : 0),
    legendStatuses,
    tableHeight,
  };
};

const renderMarLegend = (model: MarTableModel): string => {
  if (model.legendStatuses.length === 0) return "";
  const y = model.tableHeight + MAR_LEGEND_HEIGHT * 0.65;
  // SVG collapses runs of spaces, so entries are separated with dx.
  const parts = model.legendStatuses.map((status, index) => {
    const glyph = STATUS_GLYPHS[status] ?? status;
    const weight = statusNeedsFlag(status) ? "700" : "600";
    const dx = index === 0 ? "" : ' dx="18"';
    return `<tspan${dx} font-weight="${weight}" fill="#1e293b">${escapeXml(glyph)}</tspan><tspan dx="4">${escapeXml(STATUS_LEGEND_LABELS[status] ?? status)}</tspan>`;
  });
  return `<text x="8" y="${fmt(y)}" font-family="sans-serif" font-size="11" fill="#475569" text-anchor="start" data-role="mar-legend">${parts.join("")}</text>`;
};

export const renderMarSvg = (spec: MarSpec): string => {
  const model = buildMarTableModel(spec);
  const tableG = renderDocTable(model.input);

  const ariaLabel = spec.caption?.en
    ? escapeXml(spec.caption.en)
    : "Medication Administration Record";

  const legend = renderMarLegend(model);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${fmt(model.width)}" height="${fmt(model.height)}" viewBox="0 0 ${fmt(model.width)} ${fmt(model.height)}" role="img" aria-label="${ariaLabel}" data-kind="mar">\n${tableG}${legend ? `\n${legend}` : ""}\n</svg>`;
};

// ---------- fixtures ----------

const fixtures: VisualKindModule<MarSpec>["fixtures"] = {
  valid: [
    // Four-slot MAR: held enoxaparin dose at 1800 (single keyed cell); isHighAlert med
    {
      kind: "mar",
      timeGrid: ["0600", "1200", "1800", "2400"],
      medications: [
        {
          name: "enoxaparin",
          dose: "40 mg",
          route: "SubQ",
          frequency: "daily",
          administrations: [
            { time: "0600", status: "given" },
            { time: "1800", status: "held" },
          ],
          isHighAlert: true,
        },
        {
          name: "metoprolol",
          dose: "25 mg",
          route: "PO",
          frequency: "BID",
          administrations: [
            { time: "0600", status: "given" },
            { time: "1200", status: "given" },
            { time: "1800", status: "due" },
          ],
        },
      ],
      caption: { en: "Medication Administration Record", zh: "药物给药记录" },
    },
    // Two-row MAR: concurrent rate-lowering agents (timing collision, keyed_relationship)
    {
      kind: "mar",
      timeGrid: ["0800", "1200", "1600", "2000"],
      medications: [
        {
          name: "metoprolol",
          dose: "25 mg",
          route: "PO",
          frequency: "BID",
          administrations: [
            { time: "0800", status: "given" },
            { time: "1200", status: "given" },
            { time: "2000", status: "due" },
          ],
        },
        {
          name: "diltiazem",
          dose: "30 mg",
          route: "PO",
          frequency: "TID",
          administrations: [
            { time: "0800", status: "given" },
            { time: "1200", status: "given" },
            { time: "1600", status: "late" },
          ],
        },
      ],
    },
  ],
  invalid: [
    // medications_empty
    { spec: { kind: "mar", timeGrid: ["0600"], medications: [] }, expectCode: "medications_empty" },
    // duplicate_medication_name
    {
      spec: {
        kind: "mar",
        timeGrid: ["0600", "1200"],
        medications: [
          { name: "heparin", dose: "5000 units", route: "SubQ", frequency: "q8h", administrations: [] },
          { name: "heparin", dose: "10000 units", route: "IV", frequency: "q12h", administrations: [] },
        ],
      },
      expectCode: "duplicate_medication_name",
    },
    // invalid_route
    {
      spec: {
        kind: "mar",
        timeGrid: ["0600"],
        medications: [{ name: "aspirin", dose: "81 mg", route: "oral", frequency: "daily", administrations: [] }],
      },
      expectCode: "invalid_route",
    },
    // admin_time_not_in_grid
    {
      spec: {
        kind: "mar",
        timeGrid: ["0600", "1200"],
        medications: [
          { name: "lisinopril", dose: "10 mg", route: "PO", frequency: "daily", administrations: [{ time: "0800", status: "given" }] },
        ],
      },
      expectCode: "admin_time_not_in_grid",
    },
    // duplicate_administration
    {
      spec: {
        kind: "mar",
        timeGrid: ["0600", "1200"],
        medications: [
          { name: "furosemide", dose: "40 mg", route: "IV", frequency: "BID", administrations: [{ time: "0600", status: "given" }, { time: "0600", status: "given" }] },
        ],
      },
      expectCode: "duplicate_administration",
    },
    // time_grid_duplicate
    { spec: { kind: "mar", timeGrid: ["0600", "0600"], medications: [{ name: "aspirin", dose: "81 mg", route: "PO", frequency: "daily", administrations: [] }] }, expectCode: "time_grid_duplicate" },
    // invalid_status
    {
      spec: {
        kind: "mar",
        timeGrid: ["0600"],
        medications: [
          { name: "warfarin", dose: "5 mg", route: "PO", frequency: "daily", administrations: [{ time: "0600", status: "pending" }] },
        ],
      },
      expectCode: "invalid_status",
    },
  ],
};

export const marModule: VisualKindModule<MarSpec> = {
  kind: "mar",
  validate: validateMar,
  selfCheck: selfCheckMar,
  renderSvg: renderMarSvg,
  fixtures,
};

registerVisual(marModule as VisualKindModule);
