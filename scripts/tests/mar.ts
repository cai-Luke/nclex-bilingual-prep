/** Dedicated MAR renderer and shared-table regression contract. */
import { readFileSync } from "node:fs";
import "../../src/visuals/kinds";
import { loadPromotedVisualRecords } from "../promoted-visual-parity";
import {
  MAR_LEGEND_HEIGHT,
  buildMarTableModel,
  marCanvasWidth,
  renderMarSvg,
  selfCheckMar,
  validateMar,
  wrapText,
} from "../../src/visuals/kinds/mar/index";
import { measureDocTable, renderDocTable, type DocTableCell } from "../../src/visuals/primitives/table";
import type { MarSpec } from "../../src/visuals/kinds/mar/types";
import type { Question } from "../../src/types";

const assert: (condition: unknown, message: string) => asserts condition = (condition, message) => {
  if (!condition) throw new Error(`[mar test] FAIL: ${message}`);
};

const pass = (message: string): void => console.log(`  ✓ ${message}`);
const compact = (value: string): string => value.replace(/\s/g, "");
const SVG_ROUNDING_TOLERANCE = 0.011;
const nearlyEqual = (left: number, right: number): boolean => Math.abs(left - right) < SVG_ROUNDING_TOLERANCE;
const cellObject = (value: string | DocTableCell | undefined): DocTableCell =>
  typeof value === "string" ? { text: value } : value ?? { text: "" };

const attributes = (tag: string): Record<string, string> => {
  const result: Record<string, string> = {};
  for (const match of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) result[match[1]] = match[2];
  return result;
};

const nestedViewports = (svg: string): Record<string, string>[] =>
  [...svg.matchAll(/<svg\b[^>]*data-table-(?:column|header|row)="[^"]*"[^>]*>/g)]
    .map(match => attributes(match[0]));

const rootDimensions = (svg: string): { width: number; height: number; viewWidth: number; viewHeight: number } => {
  const tag = svg.match(/^<svg\b[^>]*>/)?.[0];
  assert(tag, "root SVG tag must exist");
  const attrs = attributes(tag);
  const viewBox = attrs.viewBox?.split(" ").map(Number);
  assert(viewBox?.length === 4, "root viewBox must contain four numbers");
  return {
    width: Number(attrs.width),
    height: Number(attrs.height),
    viewWidth: viewBox[2],
    viewHeight: viewBox[3],
  };
};

console.log("\n=== Promoted corpus and forcing identity ===");
const allRecords = await loadPromotedVisualRecords();
const marRecords = allRecords.filter(record => record.ref.visual.kind === "mar");
assert(marRecords.length === 11, `expected 11 promoted MAR records, got ${marRecords.length}`);
assert(marRecords.every(record => record.carrierRoute === "top-level-question"), "every promoted MAR must be top-level-question");
const forcingRecord = marRecords.find(record => record.parityId === "gpt_fresh_2026_06_22_vis_06");
assert(forcingRecord, "forcing record must load by exact promoted parity ID");
assert(forcingRecord.carrierQuestionId === "gpt_fresh_2026_06_22_vis_06", "forcing carrier ID must match exactly");
assert(marRecords.every(record => marCanvasWidth((record.ref.visual as MarSpec).timeGrid.length) === 600), "current promoted corpus must remain 600 units wide");
pass("11 promoted top-level MARs found; forcing identity present; all remain 600 units wide");

const forcingSpec = forcingRecord.ref.visual as MarSpec;
const forcingQuestion = forcingRecord.carrierQuestion as unknown as Question;
const forcingModel = buildMarTableModel(forcingSpec);
const forcingSvg = renderMarSvg(forcingSpec);
assert(forcingSvg === renderMarSvg(forcingSpec), "identical input must produce byte-identical SVG");
assert(validateMar(forcingSpec).length === 0, "forcing record must validate");
assert(selfCheckMar(forcingSpec, forcingQuestion).length === 0, "forcing record keyed cells must self-check");

const invalidStatus = structuredClone(forcingSpec);
invalidStatus.medications[0].administrations[0].status = "bad" as never;
assert(validateMar(invalidStatus).some(error => error.code === "invalid_status"), "status validation must reject unknown values");
const brokenQuestion = structuredClone(forcingQuestion) as unknown as Record<string, unknown>;
const brokenMeta = brokenQuestion.meta as Record<string, unknown>;
const keyedCells = structuredClone(brokenMeta.keyed_cells) as Record<string, unknown>[];
keyedCells[0].time = "does-not-exist";
brokenMeta.keyed_cells = keyedCells;
assert(selfCheckMar(forcingSpec, brokenQuestion).some(error => error.code === "self_check_keyed_cell_absent"), "selfCheck must reject an unresolved keyed cell");
pass("validation/selfCheck behavior and deterministic rendering remain load-bearing");

console.log("\n=== Wrapping policy and row/header metrics ===");
const forcingMedIndex = forcingSpec.medications.findIndex(med => med.name === "Heparin Discontinue Order");
assert(forcingMedIndex >= 0, "forcing medication must be present");
const forcingMedCell = cellObject(forcingModel.input.rows[forcingMedIndex].cells.med);
assert((forcingMedCell.displayLines?.length ?? 0) > 1, "forcing medication must render on multiple lines");
assert(compact(forcingMedCell.displayLines!.join("")) === compact(forcingMedCell.text), "forcing medication lines must preserve every authored character");

for (const text of ["hydrocodone-acetaminophen", "trimethoprim-sulfamethoxazole"]) {
  const first = wrapText(text, 80, 12);
  const second = wrapText(text, 80, 12);
  assert(JSON.stringify(first) === JSON.stringify(second), `${text} wrapping must be deterministic`);
  assert(first.length > 1 && first.join("") === text, `${text} must wrap without losing its hyphen`);
}
const longToken = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijkl";
const hardBreak = wrapText(longToken, 40, 12);
assert(hardBreak.length > 1 && hardBreak.join("") === longToken, "unbroken token must hard-break without loss");

const wideStress = "WWWWWWMMMMMM@@@@@@%%%%%%";
const narrowStress = "iiiiiiiiiiiiiiiiiiiiiiii";
const wideLines = wrapText(wideStress, 70, 12);
const narrowLines = wrapText(narrowStress, 70, 12);
assert(wideLines.length > narrowLines.length, `wide ASCII glyphs must wrap more conservatively than narrow glyphs (${wideLines.length} vs ${narrowLines.length})`);
assert(wideLines.join("") === wideStress, "wide-glyph wrapping must preserve every character");
const independentWideEm: Record<string, number> = { W: 0.99, M: 0.92, "@": 1, "%": 0.95 };
for (const line of wideLines) {
  const independentWidth = [...line].reduce((sum, glyph) => sum + independentWideEm[glyph] * 12, 0);
  assert(independentWidth <= 70, `wide-glyph line '${line}' exceeds independent conservative bound: ${independentWidth.toFixed(2)}px > 70px`);
}

const metricSpec: MarSpec = {
  kind: "mar",
  timeGrid: ["0800"],
  medications: [
    { name: "ASA", dose: "81 mg", route: "PO", frequency: "daily", administrations: [] },
    { name: "WWWWWWWWWWWWWWWWWWWW", dose: "1 mg", route: "PO", frequency: "daily", administrations: [] },
    { name: "WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW", dose: "1 mg", route: "PO", frequency: "daily", administrations: [] },
  ],
};
const metricModel = buildMarTableModel(metricSpec);
assert(metricModel.input.rows[0].rowHeight === 28, "one-line row must be exactly 28 units high");
assert(metricModel.input.rows[1].rowHeight === 42, `two-line row must be exactly 42 units high, got ${metricModel.input.rows[1].rowHeight}`);
assert(metricModel.input.rows[2].rowHeight === 56, `three-line row must be exactly 56 units high, got ${metricModel.input.rows[2].rowHeight}`);
assert(metricModel.input.headerHeight === 32, "four-digit header must remain exactly 32 units high");

const longHeaderSpec: MarSpec = {
  kind: "mar",
  timeGrid: ["VERY-LONG-HEADER-LABEL"],
  medications: [{ name: "ASA", dose: "81 mg", route: "PO", frequency: "daily", administrations: [] }],
};
const longHeaderModel = buildMarTableModel(longHeaderSpec);
const longHeaderLines = longHeaderModel.input.columnHeaderLines?.[4];
assert(longHeaderLines && longHeaderLines.length > 1, "synthetic long time header must wrap");
assert(longHeaderModel.input.headerHeight === longHeaderLines.length * 13 + 12, "long header height must exactly follow resolved line count");
pass("wide glyphs, hyphens, hard breaks, and exact 28/42/56/header metrics verified");

console.log("\n=== Status, bold, source preservation, and geometry ===");
for (const [medication, time] of [["Heparin Infusion", "0800"], ["Apixaban", "0900"], ["Heparin Discontinue Order", "1000"]] as const) {
  const medIndex = forcingSpec.medications.findIndex(med => med.name === medication);
  const timeIndex = forcingSpec.timeGrid.indexOf(time);
  assert(medIndex >= 0 && timeIndex >= 0, `${medication}/${time} must exist`);
  assert(forcingSpec.medications[medIndex].administrations.some(admin => admin.time === time), `${medication} must align to ${time}`);
  assert(cellObject(forcingModel.input.rows[medIndex].cells[`t_${time}`]).text.length > 0, `${medication}/${time} must have a rendered status glyph`);
}

const flagSpec: MarSpec = {
  kind: "mar",
  timeGrid: ["0800", "1200"],
  medications: [{
    name: "trimethoprim-sulfamethoxazole",
    dose: "160 mg/800 mg",
    route: "PO",
    frequency: "BID",
    administrations: [{ time: "0800", status: "held" }, { time: "1200", status: "given" }],
    isHighAlert: true,
  }],
};
const flagModel = buildMarTableModel(flagSpec);
const flagRowHeight = flagModel.input.rows[0].rowHeight!;
const flagSvg = renderMarSvg(flagSpec);
const headerHeight = flagModel.input.headerHeight!;
const flagRect = [...flagSvg.matchAll(/<rect\b[^>]*fill="#fef9c3"[^>]*\/>/g)].map(match => attributes(match[0]));
assert(flagRect.length === 1, `expected exactly one flagged background, got ${flagRect.length}`);
assert(Number(flagRect[0].y) === headerHeight + 1, "flag background y must match resolved row top + 1");
assert(Number(flagRect[0].height) === flagRowHeight - 2, "flag background height must exactly fill resolved row interior");

const medicationViewport = flagSvg.match(/<svg\b[^>]*data-table-column="med"[^>]*data-table-row="0"[^>]*>(.*?)<\/svg>/)?.[0];
assert(medicationViewport, "high-alert medication viewport must exist");
const medLineCount = cellObject(flagModel.input.rows[0].cells.med).displayLines!.length;
assert((medicationViewport.match(/<text\b/g) ?? []).length === medLineCount, "medication viewport must render every wrapped line");
assert((medicationViewport.match(/font-weight="600"/g) ?? []).length === medLineCount, "every medication-name line must retain bold styling");

const viewports = nestedViewports(forcingSvg);
const columns = forcingModel.input.columns;
const totalFr = columns.reduce((sum, col) => sum + (col.widthFr ?? 1), 0);
const widths = columns.map(col => (col.widthFr ?? 1) / totalFr * forcingModel.width);
const xs: number[] = [];
widths.reduce((x, width) => { xs.push(x); return x + width; }, 0);
const rowYs: number[] = [];
forcingModel.input.rows.reduce((y, row) => { rowYs.push(y); return y + row.rowHeight!; }, forcingModel.input.headerHeight!);
assert(viewports.length === columns.length * (forcingModel.input.rows.length + 1), "every header/body cell, including blanks, must have one contained viewport");
for (const viewport of viewports) {
  const colIndex = columns.findIndex(col => col.key === viewport["data-table-column"]);
  assert(colIndex >= 0, `unknown viewport column ${viewport["data-table-column"]}`);
  const x = Number(viewport.x);
  const y = Number(viewport.y);
  const width = Number(viewport.width);
  const height = Number(viewport.height);
  assert(nearlyEqual(x, xs[colIndex] + 1) && nearlyEqual(width, widths[colIndex] - 2), `viewport ${viewport["data-table-column"]} must match its individual column bounds`);
  assert(x >= xs[colIndex] - SVG_ROUNDING_TOLERANCE && x + width <= xs[colIndex] + widths[colIndex] + SVG_ROUNDING_TOLERANCE, "viewport must not cross its column bounds");
  if (viewport["data-table-header"] === "true") {
    assert(nearlyEqual(y, 1) && nearlyEqual(height, forcingModel.input.headerHeight! - 2), "header viewport must match resolved header bounds");
  } else {
    const rowIndex = Number(viewport["data-table-row"]);
    const rowHeight = forcingModel.input.rows[rowIndex].rowHeight!;
    assert(nearlyEqual(y, rowYs[rowIndex] + 1) && nearlyEqual(height, rowHeight - 2), `row ${rowIndex} viewport must match its individual row bounds`);
    assert(y >= rowYs[rowIndex] - SVG_ROUNDING_TOLERANCE && y + height <= rowYs[rowIndex] + rowHeight + SVG_ROUNDING_TOLERANCE, "viewport must not cross its row bounds");
  }
  assert(viewport.overflow === "hidden", "each nested viewport must explicitly hide overflow");
}
assert(!forcingSvg.includes("<clipPath"), "contained cells must not emit global clip paths");

const root = rootDimensions(forcingSvg);
assert(root.width === forcingModel.width && root.viewWidth === forcingModel.width, "root width/viewBox must equal the table model width");
assert(root.height === forcingModel.height && root.viewHeight === forcingModel.height, "root height/viewBox must equal measureDocTable");
assert(forcingModel.tableHeight === measureDocTable(forcingModel.input), "MAR table height and shared measurement must agree exactly");
assert(forcingModel.height === forcingModel.tableHeight + (forcingModel.legendStatuses.length > 0 ? MAR_LEGEND_HEIGHT : 0), "MAR height must be the table plus the legend band");
pass("exact flag fill, multiline medication bold, per-cell bounds, and root geometry verified");

console.log("\n=== Width and promoted source-model preservation ===");
assert(marCanvasWidth(5) === 600, "five slots must remain 600 units wide");
assert(marCanvasWidth(6) === 644, "six slots must expand to 644 units");
assert(marCanvasWidth(6) / 11.5 === 56, "six-slot fraction must remain exactly 56 units");

const statusGlyphs: Record<string, string> = { given: "✓", held: "H", due: "—", missed: "×", late: "L", not_given: "NG" };
for (const record of marRecords) {
  const spec = record.ref.visual as MarSpec;
  assert(validateMar(spec).length === 0, `${record.parityId} must validate`);
  assert(selfCheckMar(spec, record.carrierQuestion).length === 0, `${record.parityId} must self-check`);
  const model = buildMarTableModel(spec);
  const svg = renderMarSvg(spec);
  assert(svg === renderMarSvg(spec), `${record.parityId} render must be deterministic`);
  assert(model.width === 600, `${record.parityId} must remain 600 units wide`);
  assert(nestedViewports(svg).length === model.input.columns.length * (model.input.rows.length + 1), `${record.parityId} must contain every cell`);
  spec.timeGrid.forEach((time, index) => {
    assert(compact(model.input.columnHeaderLines?.[index + 4]?.join("") ?? "") === compact(time), `${record.parityId} time label must survive`);
  });
  spec.medications.forEach((med, rowIndex) => {
    const row = model.input.rows[rowIndex];
    for (const [key, source] of [["med", med.name], ["dose", med.dose], ["freq", med.frequency]] as const) {
      const cell = cellObject(row.cells[key]);
      assert(cell.text === source && compact(cell.displayLines?.join("") ?? "") === compact(source), `${record.parityId} ${key} must survive in source/line model`);
    }
    assert(cellObject(row.cells.rte).text === med.route, `${record.parityId} route must survive`);
    for (const admin of med.administrations) {
      assert(cellObject(row.cells[`t_${admin.time}`]).text === statusGlyphs[admin.status], `${record.parityId} ${admin.time} status must survive`);
    }
  });
}
pass("five/six-slot widths and all 11 promoted source/line/status models verified");

console.log("\n=== FB01 U1: status legend and word-boundary wrap ===");
const pieces = (text: string) => text.split(/\s+/).flatMap(word => word.split(/((?<=-)|(?=-))/)).filter(Boolean);
for (const record of marRecords) {
  const spec = record.ref.visual as MarSpec;
  const model = buildMarTableModel(spec);
  const svg = renderMarSvg(spec);
  const fracTotal = model.input.columns.reduce((sum, col) => sum + (col.widthFr ?? 1), 0);
  assert(Math.abs(fracTotal - (5.5 + spec.timeGrid.length)) < 1e-9, `${record.parityId} column fractions must keep their total`);
  model.input.rows.forEach(row => {
    for (const key of ["med", "dose", "freq"]) {
      const cell = cellObject(row.cells[key]);
      const whole = new Set(pieces(cell.text));
      for (const line of cell.displayLines ?? [cell.text]) {
        for (const piece of pieces(line)) assert(whole.has(piece), `${record.parityId} ${key} line '${line}' breaks inside a word`);
      }
    }
  });
  const shown = new Set(spec.medications.flatMap(med => med.administrations.map(admin => admin.status)));
  assert(JSON.stringify([...model.legendStatuses].sort()) === JSON.stringify([...shown].sort()), `${record.parityId} legend must list exactly the statuses shown`);
  const legend = svg.match(/<text\b[^>]*data-role="mar-legend"[^>]*>(.*?)<\/text>/)?.[1] ?? "";
  for (const status of shown) assert(legend.includes(`>${statusGlyphs[status]}</tspan>`), `${record.parityId} legend must show the ${status} glyph`);
}
const noAdminSpec: MarSpec = { kind: "mar", timeGrid: ["0800"], medications: [{ name: "ASA", dose: "81 mg", route: "PO", frequency: "daily", administrations: [] }] };
const noAdminModel = buildMarTableModel(noAdminSpec);
assert(noAdminModel.legendStatuses.length === 0 && noAdminModel.height === noAdminModel.tableHeight, "a MAR with no statuses must not add a legend band");
assert(!renderMarSvg(noAdminSpec).includes("mar-legend"), "a MAR with no statuses must not render a legend");
const fitsSpec: MarSpec = { kind: "mar", timeGrid: ["0800", "1200", "1600", "2000"], medications: [{ name: "metoprolol", dose: "25 mg", route: "PO", frequency: "BID", administrations: [] }] };
assert(buildMarTableModel(fitsSpec).input.columns.map(col => col.widthFr).join(",") === "2,1.5,1,1,1,1,1,1", "MARs whose words fit must keep the default fractions");
pass("legend lists exactly the shown statuses; no promoted MAR breaks inside a word; default fractions kept when words fit");

console.log("\n=== FB01 U1 r2: allocator guarantees (per cell, per header, exact total) ===");
// Default-width layout, computed here from the §4.1 fractions (not from the allocator).
const BODY = 12;
const HEADER = 11;
const PAD = 16;
// Independent of the allocator: pieces between whitespace and hyphens (r4: "9:00-10:00" -> 9:00, 10:00).
const clockPieces = (text: string) => text.trim().split(/\s+/).flatMap(word => word.split("-")).filter(Boolean);
const frUnitOf = (spec: MarSpec) => marCanvasWidth(spec.timeGrid.length) / (5.5 + spec.timeGrid.length);
const defaultLayout = (spec: MarSpec) => {
  const frUnit = marCanvasWidth(spec.timeGrid.length) / (5.5 + spec.timeGrid.length);
  const w = (fr: number) => frUnit * fr - PAD;
  return {
    cells: spec.medications.map(med => ({
      med: wrapText(med.name, w(2), BODY).length,
      dose: wrapText(med.dose, w(1.5), BODY).length,
      freq: wrapText(med.frequency, w(1), BODY).length,
    })),
    times: spec.timeGrid.map(t => wrapText(t, w(1), HEADER).length),
    routes: spec.medications.map(med => wrapText(med.route, w(1), BODY).length),
    timeWhole: spec.timeGrid.map(t => {
      const whole = new Set(wrapText(t, w(1), HEADER).flatMap(clockPieces));
      return clockPieces(t).filter(piece => whole.has(piece));
    }),
  };
};
const checkGuarantees = (label: string, spec: MarSpec) => {
  const model = buildMarTableModel(spec);
  const before = defaultLayout(spec);
  const fr = model.input.columns.map(col => col.widthFr ?? 1);
  const total = fr.reduce((sum, value) => sum + value, 0);
  assert(Math.abs(total - (5.5 + spec.timeGrid.length)) < 1e-9, `${label}: weighted total must stay exact (${total})`);
  for (const value of fr) assert(Math.abs(value * 100 - Math.round(value * 100)) < 1e-9, `${label}: fractions are whole hundredths`);
  assert(fr[0] - 2 <= 0.5 + 1e-9 && fr[1] - 1.5 <= 0.5 + 1e-9 && fr[3] - 1 <= 0.5 + 1e-9, `${label}: growth cap 0.50`);
  const slotFr = fr.slice(4);
  assert(slotFr.every(value => value === slotFr[0]), `${label}: every time column gets the same width`);
  spec.medications.forEach((med, rowIndex) => {
    const row = model.input.rows[rowIndex];
    for (const key of ["med", "dose", "freq"] as const) {
      const got = cellObject(row.cells[key]).displayLines?.length ?? 1;
      assert(got <= before.cells[rowIndex][key], `${label}: ${key} '${cellObject(row.cells[key]).text}' gains lines (${before.cells[rowIndex][key]} -> ${got})`);
    }
  });
  spec.timeGrid.forEach((time, index) => {
    const got = model.input.columnHeaderLines?.[index + 4]?.length ?? 1;
    assert(got <= before.times[index], `${label}: time label '${time}' gains lines (${before.times[index]} -> ${got})`);
    // r3: words whole on one default line stay whole (e.g. "10:00" never becomes "10:0" / "0 AM").
    const shown = new Set((model.input.columnHeaderLines?.[index + 4] ?? [time]).flatMap(clockPieces));
    for (const word of before.timeWhole[index]) assert(shown.has(word), `${label}: time label '${time}' splits '${word}'`);
  });
  // r3: a route that fits one line at the default still does; if any route overflows at the default, the column keeps 1.00.
  const routeFr = fr[2];
  spec.medications.forEach((med, rowIndex) => {
    if (before.routes[rowIndex] === 1) assert(wrapText(med.route, frUnitOf(spec) * routeFr - PAD, BODY).length === 1, `${label}: route '${med.route}' no longer fits one line`);
  });
  if (before.routes.some(count => count > 1)) assert(routeFr >= 1 - 1e-9, `${label}: route column donated although a route already overflows (${routeFr})`);
  return model;
};
for (const record of marRecords) checkGuarantees(record.parityId, record.ref.visual as MarSpec);
// vis_06: the per-cell guard keeps "Heparin Infusion" on one line while "continuous" fits.
{
  const record = marRecords.find(r => r.parityId.includes("gpt_fresh_2026_06_22_vis_06"));
  assert(record, "vis_06 must be a promoted MAR");
  const model = checkGuarantees("vis_06", record!.ref.visual as MarSpec);
  const heparin = model.input.rows.find(row => cellObject(row.cells.med).text === "Heparin Infusion")!;
  assert(cellObject(heparin.cells.med).displayLines!.length === 1, "vis_06: Heparin Infusion stays on one line");
  assert(cellObject(heparin.cells.freq).displayLines!.length === 1, "vis_06: continuous fits on one line");
}
// Reviewer fixtures A-C (synthetic, layout only; one due entry at the first slot).
const marFixture = (times: string[], rows: Array<[string, string, string, string]>): MarSpec => ({
  kind: "mar",
  timeGrid: times,
  medications: rows.map(([name, dose, route, frequency]) => ({ name, dose, route, frequency, administrations: [{ time: times[0], status: "due" }] })),
} as MarSpec);
const methyl: [string, string, string, string] = ["methylprednisolone", "40 mg", "IV", "q12h"];
const linesOf = (model: ReturnType<typeof buildMarTableModel>, rowIndex: number, key: string) => cellObject(model.input.rows[rowIndex].cells[key]).displayLines ?? [];
{
  const spec = marFixture(["0830", "1230", "2030"], [methyl, ["0.9% sodium chloride flush", "10 mL", "IV", "per protocol"]]);
  assert(validateMar(spec).length === 0, "fixture A validates");
  const model = checkGuarantees("fixture A", spec);
  assert(linesOf(model, 0, "med").join("|") === "methylprednisolone", `fixture A: methylprednisolone on one line (${linesOf(model, 0, "med").join("|")})`);
  assert(linesOf(model, 1, "freq").join("|") === "per |protocol", `fixture A: 'per protocol' breaks at the space (${linesOf(model, 1, "freq").join("|")})`);
}
{
  const spec = marFixture(["6 AM", "8 AM", "10 AM", "12 PM"], [methyl, ["Heparin Infusion", "Continuous", "IV", "continuous"]]);
  assert(validateMar(spec).length === 0, "fixture B validates");
  const model = checkGuarantees("fixture B", spec);
  assert(spec.timeGrid.every((_, i) => model.input.columnHeaderLines?.[i + 4]?.length === 1), "fixture B: all four time labels on one line");
  assert(model.input.headerHeight === 32, `fixture B: header height stays 32 (${model.input.headerHeight})`);
  assert(linesOf(model, 0, "med").length === 1 && linesOf(model, 1, "freq").length === 1, "fixture B: methylprednisolone and continuous fit");
}
{
  const spec = marFixture(["0800", "1000", "1200", "1400"], [methyl]);
  assert(validateMar(spec).length === 0, "fixture C validates");
  const model = checkGuarantees("fixture C", spec);
  assert(linesOf(model, 0, "med").join("|") === "methylprednisolone", `fixture C: medication gets its full width (${linesOf(model, 0, "med").join("|")})`);
}
// r3 reviewer controls D, D2, F, E (synthetic layout only; exact rows from the R2 review).
{
  const g1 = ["6 AM", "8 AM", "10 AM", "12 PM"];
  const heparin: [string, string, string, string] = ["Heparin Infusion", "Continuous", "IV", "continuous"];
  const heparin2: [string, string, string, string] = ["Heparin Infusion", "500 units/h", "IV", "continuous"];
  const timolol: [string, string, string, string] = ["Timolol", "1 drop", "ophthalmic", "BID"];
  const frOf = (model: ReturnType<typeof buildMarTableModel>) => model.input.columns.map(col => col.widthFr ?? 1);
  const d = marFixture(g1, [methyl, heparin, timolol]);
  assert(validateMar(d).length === 0, "fixture D validates");
  const dModel = checkGuarantees("fixture D", d);
  assert(frOf(dModel).slice(0, 5).join("/") === "2/1.5/1/1/1", `fixture D: ophthalmic overflows at default, so no feasible allocation keeps it; defaults kept (${frOf(dModel).join("/")})`);
  const d2 = marFixture(g1, [methyl, heparin2, timolol]);
  assert(validateMar(d2).length === 0, "fixture D2 validates");
  const d2Model = checkGuarantees("fixture D2", d2);
  assert(frOf(d2Model)[2] === 1, `fixture D2: route column stays 1.00 (${frOf(d2Model)[2]})`);
  assert(linesOf(d2Model, 0, "med").join("|") === "methylprednisolone", `fixture D2: methylprednisolone intact (${linesOf(d2Model, 0, "med").join("|")})`);
  const f = marFixture(["6:00 AM", "8:00 AM", "10:00 AM", "12:00 PM"], [methyl, heparin2]);
  assert(validateMar(f).length === 0, "fixture F validates");
  const fModel = checkGuarantees("fixture F", f);
  const tenLines = (fModel.input.columnHeaderLines?.[6] ?? []).map(line => line.trim());
  assert(tenLines.join("|") === "10:00|AM", `fixture F: '10:00 AM' keeps its clock digits whole (${tenLines.join("|")})`);
  assert(linesOf(fModel, 0, "med").join("|") === "methylprednisolone", `fixture F: methylprednisolone intact (${linesOf(fModel, 0, "med").join("|")})`);
  const e = marFixture(["0800", "1000", "1200", "1400"], [["IV methylprednisolone injection", "40 mg", "IV", "q12h"]]);
  assert(validateMar(e).length === 0, "fixture E validates");
  const eModel = checkGuarantees("fixture E", e);
  assert(linesOf(eModel, 0, "med").map(line => line.trim()).join("|") === "IV methylprednisolone|injection", `fixture E: two lines with the drug name whole (${linesOf(eModel, 0, "med").join("|")})`);
  // r4: hyphenated clock ranges keep each clock whole (R3 split them as 9:00-1 / 0:00 and 09:0 / 0-10: / 00).
  for (const [label, range] of [["G", "9:00-10:00"], ["G2", "09:00-10:00"]] as const) {
    const g = marFixture([range, "11:00-12:00", "13:00-14:00", "15:00-16:00"], [methyl, heparin2]);
    assert(validateMar(g).length === 0, `fixture ${label} validates`);
    const gModel = checkGuarantees(`fixture ${label}`, g);
    const head = (gModel.input.columnHeaderLines?.[4] ?? [range]).map(line => line.trim());
    const pieces = new Set(head.flatMap(clockPieces));
    assert(pieces.has(range.split("-")[0]) && pieces.has("10:00"), `fixture ${label}: '${range}' keeps both clocks whole (${head.join("|")})`);
    assert(linesOf(gModel, 0, "med").join("|") === "methylprednisolone", `fixture ${label}: methylprednisolone intact (${linesOf(gModel, 0, "med").join("|")})`);
    pass(`r4 control ${label}: '${range}' -> ${head.join(" / ")}; fractions ${frOf(gModel).slice(0, 5).join("/")}`);
  }
  pass(`r3 controls: D keeps defaults (${frOf(dModel).slice(0, 5).join("/")}), D2 ${frOf(d2Model).slice(0, 5).join("/")}, F ${frOf(fModel).slice(0, 5).join("/")}, E ${frOf(eModel).slice(0, 5).join("/")}`);
}
// Sweep: synthetic MARs from clinical-length words; the guarantees hold for every one.
{
  const names = ["methylprednisolone", "Heparin Infusion", "piperacillin-tazobactam", "0.9% sodium chloride flush", "Parenteral Nutrition", "acetaminophen", "Regular Insulin", "vancomycin", "ASA", "IV methylprednisolone injection"];
  const doses = ["40 mg", "Continuous", "4.5 g", "10 mL", "1,000 units/hr", "6 units", "160 mg/800 mg"];
  const freqs = ["q12h", "continuous", "per protocol", "q8h PRN anxiety", "once", "BID", "PRN protocol"];
  const grids = [["0830", "1230", "2030"], ["6 AM", "8 AM", "10 AM", "12 PM"], ["0800", "1000", "1200", "1400"], ["0600", "1000", "1200", "1400", "1800"], ["10:00 PM", "2 AM"], ["6:00 AM", "8:00 AM", "10:00 AM", "12:00 PM"], ["9:00-10:00", "11:00-12:00", "13:00-14:00", "15:00-16:00"], ["09:00-10:00", "11:00-12:00"]];
  const secondRoutes = ["PO", "ophthalmic", "SubQ"];
  let count = 0;
  for (const grid of grids) {
    for (let a = 0; a < names.length; a += 1) {
      for (let b = 0; b < doses.length; b += 1) {
        const spec = marFixture(grid, [[names[a], doses[b], "IV", freqs[(a + b) % freqs.length]], [names[(a + 3) % names.length], doses[(b + 2) % doses.length], secondRoutes[(a + b) % secondRoutes.length], freqs[(a + 2 * b + 1) % freqs.length]]]);
        assert(validateMar(spec).length === 0, `sweep ${count}: synthetic MAR validates (${validateMar(spec).join("; ")})`);
        checkGuarantees(`sweep ${count}`, spec);
        count += 1;
      }
    }
  }
  pass(`allocator guarantees hold on all promoted MARs, vis_06, fixtures A-C, controls D/D2/F/E and ${count} synthetic MARs`);
}

console.log("\n=== FB01 U1 r2: legend pairs each glyph with its exact label, in order ===");
const LEGEND_ORDER: Array<[string, string, string]> = [["given", "✓", "Given"], ["held", "H", "Held"], ["due", "—", "Due"], ["missed", "×", "Missed"], ["late", "L", "Late"], ["not_given", "NG", "Not given"]];
const legendPairs = (svg: string) => {
  const body = svg.match(/<text\b[^>]*data-role="mar-legend"[^>]*>(.*?)<\/text>/)?.[1] ?? "";
  const spans = [...body.matchAll(/<tspan\b[^>]*>(.*?)<\/tspan>/g)].map(m => m[1].replace(/&amp;/g, "&"));
  const pairs: string[] = [];
  for (let i = 0; i < spans.length; i += 2) pairs.push(`${spans[i]} ${spans[i + 1]}`);
  return pairs;
};
for (const record of marRecords) {
  const spec = record.ref.visual as MarSpec;
  const shown = new Set(spec.medications.flatMap(med => med.administrations.filter(admin => spec.timeGrid.includes(admin.time)).map(admin => admin.status)));
  const expected = LEGEND_ORDER.filter(([status]) => shown.has(status as never)).map(([, glyph, label]) => `${glyph} ${label}`);
  assert(JSON.stringify(legendPairs(renderMarSvg(spec))) === JSON.stringify(expected), `${record.parityId} legend pairs ${JSON.stringify(legendPairs(renderMarSvg(spec)))}`);
}
{
  const times = ["0600", "0800", "1000", "1200", "1400", "1600"];
  const allSix: MarSpec = { kind: "mar", timeGrid: times, medications: [{ name: "test", dose: "1 mg", route: "PO", frequency: "q4h", administrations: [
    { time: "1600", status: "not_given" }, { time: "1400", status: "late" }, { time: "1200", status: "missed" }, { time: "1000", status: "due" }, { time: "0800", status: "held" }, { time: "0600", status: "given" },
  ] }] } as MarSpec;
  assert(JSON.stringify(legendPairs(renderMarSvg(allSix))) === JSON.stringify(LEGEND_ORDER.map(([, g, l]) => `${g} ${l}`)), "six statuses out of order still list in legend order with their own labels");
}
pass("legend glyph/label pairs match exactly, in order, for all promoted MARs and a six-status control");

console.log("\n=== Shared primitive and CSS non-regression ===");
const legacyInput = {
  columns: [
    { key: "a", label: "ColA", widthFr: 1, align: "left" as const },
    { key: "b", label: "ColB", widthFr: 1, align: "center" as const },
  ],
  rows: [
    { cells: { a: "hello", b: { text: "world", emphasis: "bold" as const } } },
    { cells: { a: { text: "flagged", emphasis: "flag" as const }, b: "plain" } },
  ],
  width: 400,
};
const expectedLegacy = `<g class="doc-table">\n<rect x="0" y="0" width="400" height="88" fill="#ffffff" stroke="#94a3b8" stroke-width="1" rx="2"/>\n<rect x="0" y="0" width="400" height="32" fill="#e2e8f0"/>\n<text x="8" y="20.8" font-family="sans-serif" font-size="11" font-weight="600" fill="#334155" text-anchor="start">ColA</text>\n<text x="300" y="20.8" font-family="sans-serif" font-size="11" font-weight="600" fill="#334155" text-anchor="middle">ColB</text>\n<line x1="0" y1="32" x2="400" y2="32" stroke="#94a3b8" stroke-width="1"/>\n<rect x="0" y="32" width="400" height="28" fill="#ffffff"/>\n<line x1="0" y1="60" x2="400" y2="60" stroke="#e2e8f0" stroke-width="1"/>\n<text x="8" y="50.2" font-family="sans-serif" font-size="12" font-weight="400" fill="#1e293b" text-anchor="start">hello</text>\n<text x="300" y="50.2" font-family="sans-serif" font-size="12" font-weight="600" fill="#1e293b" text-anchor="middle">world</text>\n<rect x="0" y="60" width="400" height="28" fill="#f8fafc"/>\n<line x1="0" y1="88" x2="400" y2="88" stroke="#e2e8f0" stroke-width="1"/>\n<rect x="1" y="61" width="198" height="26" fill="#fef9c3"/>\n<text x="8" y="78.2" font-family="sans-serif" font-size="12" font-weight="400" fill="#1e293b" text-anchor="start">flagged</text>\n<text x="300" y="78.2" font-family="sans-serif" font-size="12" font-weight="400" fill="#1e293b" text-anchor="middle">plain</text>\n<line x1="200" y1="0" x2="200" y2="88" stroke="#e2e8f0" stroke-width="1"/>\n</g>`;
assert(renderDocTable(legacyInput) === expectedLegacy, "legacy table SVG must equal the frozen pre-change bytes exactly");
assert(measureDocTable(legacyInput) === 88, "omitted multiline/containment options must preserve legacy measurement");

const variableRows = {
  columns: [{ key: "x", label: "X" }],
  rows: [{ cells: { x: "a" }, rowHeight: 42 }, { cells: { x: "b" } }, { cells: { x: "c" }, rowHeight: 56 }],
};
assert(measureDocTable(variableRows) === 158, "variable rows must be summed (32+42+28+56)");
assert(renderDocTable(variableRows).includes('height="158"'), "render and measurement must use identical resolved metrics");

const contained = renderDocTable({
  columns: [{ key: "q", label: "Q" }],
  rows: [{ cells: { q: { text: "multi", displayLines: ["line one", "line two", "line three"] } }, rowHeight: 56 }],
  containCells: true,
});
assert(nestedViewports(contained).length === 2, "one-column contained table must emit header and body viewports");
assert(nestedViewports(contained).every(viewport => viewport.overflow === "hidden"), "contained table viewports must hide overflow");
assert(!contained.includes("<clipPath"), "contained table must not emit clip IDs");

const css = readFileSync(new URL("../../src/styles.css", import.meta.url), "utf8");
const cssBlock = (selector: string) => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const block = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`))?.[1];
  assert(block, `${selector} CSS block must exist`);
  return block!;
};
// Ordinary card: the MAR keeps its emitted intrinsic size and scrolls when narrower.
const ordinaryMar = cssBlock(".rhythm-strip-svg.vis-mar svg");
assert(/width:\s*auto;/.test(ordinaryMar) && /min-width:\s*600px;/.test(ordinaryMar) && /max-width:\s*none;/.test(ordinaryMar), "ordinary MAR must preserve intrinsic MAR width");
// Focus mode magnifies to the dialog width but never compresses below the emitted canvas width.
const focusMar = cssBlock(".visual-focus-body .rhythm-strip-svg.vis-mar svg");
assert(/(^|[^-])width:\s*100%;/.test(focusMar), "focus MAR must fill the dialog width");
assert(/min-width:\s*var\(--mar-intrinsic-width,\s*600px\);/.test(focusMar), "focus MAR must never shrink below the emitted canvas width");
assert(/max-width:\s*max\(75rem,\s*var\(--mar-intrinsic-width,\s*600px\)\);/.test(focusMar), "focus MAR cap must never be below the emitted canvas width");
assert(/height:\s*auto;/.test(focusMar), "focus MAR must scale height with width");
const stimulus = readFileSync(new URL("../../src/visuals/VisualStimulus.tsx", import.meta.url), "utf8");
assert(stimulus.includes('"--mar-intrinsic-width"'), "VisualStimulus must expose the emitted MAR canvas width");
assert(css.endsWith("\n"), "styles.css must retain its final newline");
pass("frozen legacy SVG, variable measurement, containment, and ordinary/focus CSS width contracts verified");

console.log("\n✅ All MAR tests passed.\n");
