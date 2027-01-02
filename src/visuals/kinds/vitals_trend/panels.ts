import { escapeXml } from "../../primitives/escapeXml";
import { fmt, fmtNum } from "../../primitives/graphPaper";
import { buildEpicModel, colorForStyleRole, type EpicVitalsModel } from "./index";
import type { VitalsEmphasisTarget } from "./interaction";
import type { VitalKey, VitalsTrendSpec } from "./types";

/**
 * Learner presentation for `vitals_trend`: one stacked panel per vital family,
 * one labeled axis per panel, one shared time axis.
 *
 * Each panel starts from a fixed clinical window and only widens, in whole
 * steps, to hold a value or reference band outside it. It never narrows to fit
 * the data, so a stable vital sign looks stable.
 */
export type VitalsFamily = "hr" | "bp" | "rr" | "spo2" | "temp";

type FamilyDef = {
  vitals: readonly VitalKey[];
  plotHeight: number;
  window: { min: number; max: number };
  /** Widening step, and the base tick interval. */
  step: number;
  /** Ticks fall on `anchor` plus whole multiples of the tick interval. */
  anchor: number;
  /** Limits that no reading can pass. */
  floor: number;
  ceiling?: number;
};

export const VITALS_FAMILY_ORDER: readonly VitalsFamily[] = ["hr", "bp", "rr", "spo2", "temp"];

export const familyDef = (family: VitalsFamily, tempUnit?: "C" | "F"): FamilyDef => {
  switch (family) {
    case "hr":
      return { vitals: ["hr"], plotHeight: 104, window: { min: 40, max: 160 }, step: 20, anchor: 40, floor: 0 };
    case "bp":
      return { vitals: ["sbp", "dbp", "map"], plotHeight: 150, window: { min: 40, max: 200 }, step: 20, anchor: 40, floor: 0 };
    case "rr":
      return { vitals: ["rr"], plotHeight: 88, window: { min: 0, max: 40 }, step: 10, anchor: 0, floor: 0 };
    case "spo2":
      return { vitals: ["spo2"], plotHeight: 88, window: { min: 80, max: 100 }, step: 5, anchor: 80, floor: 0, ceiling: 100 };
    case "temp":
      return tempUnit === "F"
        ? { vitals: ["temp"], plotHeight: 104, window: { min: 95, max: 106 }, step: 1, anchor: 96, floor: 0 }
        : { vitals: ["temp"], plotHeight: 104, window: { min: 35, max: 41 }, step: 1, anchor: 35, floor: 0 };
  }
};

const MIN_TICK_GAP = 14;

export const familyAxis = (def: FamilyDef, values: number[]): { min: number; max: number; ticks: number[] } => {
  let { min, max } = def.window;
  const low = Math.min(min, ...values);
  const high = Math.max(max, ...values);
  while (min > low) min = Math.max(def.floor, min - def.step);
  while (max < high) max = def.ceiling === undefined ? max + def.step : Math.min(def.ceiling, max + def.step);
  let interval = def.step;
  while ((interval / (max - min)) * def.plotHeight < MIN_TICK_GAP) interval *= 2;
  const ticks: number[] = [];
  for (let tick = def.anchor + Math.ceil((min - def.anchor) / interval) * interval; tick <= max; tick += interval) {
    ticks.push(tick);
  }
  return { min, max, ticks };
};

export type VitalsPanelLegendBox<Entry extends VitalsEmphasisTarget = VitalsEmphasisTarget> = {
  entry: Entry;
  left: number;
  top: number;
  width: number;
  height: number;
};

export type VitalsPanelModel = {
  family: VitalsFamily;
  title: string;
  axis: { min: number; max: number; ticks: number[] };
  plotTop: number;
  plotBottom: number;
  headerTop: number;
  legend: VitalsPanelLegendBox<EpicVitalsModel["legend"][number]>[];
  /** Click target over the "BP (mmHg)" title when the panel also has separate legend entries. */
  heading?: VitalsPanelLegendBox;
  series: EpicVitalsModel["series"];
  referenceBand?: { low: number; high: number };
};

export type VitalsPanelsModel = {
  model: EpicVitalsModel;
  width: number;
  height: number;
  plotLeft: number;
  plotRight: number;
  timeHitPad: number;
  plotTop: number;
  plotBottom: number;
  panels: VitalsPanelModel[];
  timeLabels: VitalsTimeLabel[];
};

export type VitalsPanelsSize = "regular" | "compact";

const SIZES = {
  regular: { width: 600, plotLeft: 60, plotRight: 570, titleLeft: 60, groupLeft: 156 },
  compact: { width: 360, plotLeft: 42, plotRight: 344, titleLeft: 42, groupLeft: 124 },
} as const;
const HEADER_HEIGHT = 26;
const PANEL_GAP = 12;
const TOP_PAD = 4;
const TIME_AXIS_HEIGHT = 44;
const TIME_LABEL_ROW = 14;
const TIME_LABEL_CHAR = 7.2;
const TIME_LABEL_GAP = 4;
const TIME_LABEL_EDGE = 2;
/** Labels on different rows need this much sideways distance to read as separate columns. */
const TIME_LABEL_MIN_STEP = 8;
/** End columns reach this far past the plot so that the whole end point can be tapped. */
const TIME_HIT_PAD = 6;

export type VitalsTimeLabel = { index: number; text: string; x: number; row: 0 | 1; width: number };

const timeLabelWidth = (value: number) => fmtNum(value).length * TIME_LABEL_CHAR;

/**
 * Narrows the plot only as far as the first and last time labels need to stay
 * inside the chart while centered on their own columns. Points, gridlines, the
 * guide and the tap columns all use these limits.
 */
const plotLimits = (times: number[], layout: { width: number; plotLeft: number; plotRight: number }) => {
  if (times.length < 2) return { plotLeft: layout.plotLeft, plotRight: layout.plotRight };
  return {
    plotLeft: Math.max(layout.plotLeft, TIME_LABEL_EDGE + timeLabelWidth(times[0]) / 2),
    plotRight: Math.min(layout.plotRight, layout.width - TIME_LABEL_EDGE - timeLabelWidth(times[times.length - 1]) / 2),
  };
};

/**
 * Chooses which time labels to show. A label is always centered on its own
 * column and is never moved sideways, so labels keep the order of their times.
 * Crowded labels drop to a second row. The first and last always show. Another
 * label is left out if it fits in neither row or sits almost under a neighbor;
 * its gridline, point, readout and table column all stay.
 */
export const placeTimeLabels = (times: number[], mapX: (value: number) => number, chartWidth: number): VitalsTimeLabel[] => {
  const placed: VitalsTimeLabel[] = [];
  const last = times.length - 1;
  // The ends name the range, so they are placed first.
  const order = [0, ...(last > 0 ? [last] : []), ...times.map((_, index) => index).slice(1, Math.max(1, last))];
  for (const index of order) {
    if (index > last) continue;
    const width = timeLabelWidth(times[index]);
    const x = mapX(times[index]);
    const isEnd = index === 0 || index === last;
    if (!isEnd && (x - width / 2 < TIME_LABEL_EDGE || x + width / 2 > chartWidth - TIME_LABEL_EDGE)) continue;
    if (!isEnd && placed.some((other) => Math.abs(other.x - x) < TIME_LABEL_MIN_STEP)) continue;
    const row = ([0, 1] as const).find((candidate) => placed.every((other) =>
      other.row !== candidate || Math.abs(other.x - x) >= (other.width + width) / 2 + TIME_LABEL_GAP));
    if (row !== undefined) placed.push({ index, text: fmtNum(times[index]), x, row, width });
  }
  return placed.sort((left, right) => left.index - right.index);
};

const timeScale = (times: number[], plotLeft: number, plotRight: number) => {
  const first = times[0] ?? 0;
  const span = (times[times.length - 1] ?? first) - first;
  return (value: number) => span <= 0
    ? (plotLeft + plotRight) / 2
    : plotLeft + ((value - first) / span) * (plotRight - plotLeft);
};

export const buildVitalsPanelsModel = (
  spec: VitalsTrendSpec,
  size: VitalsPanelsSize = "regular",
): VitalsPanelsModel => {
  const model = buildEpicModel(spec);
  const layout = SIZES[size];
  const panels: VitalsPanelModel[] = [];
  let y = TOP_PAD;
  for (const family of VITALS_FAMILY_ORDER) {
    const def = familyDef(family, spec.tempUnit);
    const series = model.series.filter((entry) => def.vitals.includes(entry.vital));
    if (series.length === 0) continue;
    // buildEpicModel allows a band only for an adult record with one series.
    const referenceBand = model.referenceBand;
    const axis = familyAxis(def, [
      ...series.flatMap((entry) => entry.points.map((point) => point.value)),
      ...(referenceBand ? [referenceBand.low, referenceBand.high] : []),
    ]);
    const entries = model.legend.filter((entry) => entry.vitals.some((vital) => def.vitals.includes(vital)));
    const title = family === "bp"
      ? "BP (mmHg)"
      : `${entries[0].label} (${entries[0].unit})`;
    let left: number = family === "bp" ? layout.groupLeft : layout.titleLeft;
    const legend = entries.map((entry) => {
      const width = family !== "bp" ? 176 : entry.vitals.length === 2 ? 124 : 72;
      const box = { entry, left: left - 4, top: y, width, height: HEADER_HEIGHT - 4 };
      left += width + 4;
      return box;
    });
    // The pressure title sits left of its entries. It must be a target itself,
    // or a click on it would fall through to the time column behind it.
    let heading: VitalsPanelLegendBox | undefined;
    if (family === "bp") {
      const headingLeft = layout.titleLeft - 4;
      if (legend.length === 1) {
        legend[0].width += legend[0].left - headingLeft;
        legend[0].left = headingLeft;
      } else {
        heading = {
          entry: { key: "bp_family", label: "all blood pressure values", unit: "mmHg", vitals: series.map((item) => item.vital) },
          left: headingLeft,
          top: y,
          width: layout.groupLeft - 4 - headingLeft,
          height: HEADER_HEIGHT - 4,
        };
      }
    }
    const plotTop = y + HEADER_HEIGHT;
    const plotBottom = plotTop + def.plotHeight;
    panels.push({ family, title, axis, plotTop, plotBottom, headerTop: y, legend, ...(heading ? { heading } : {}), series, ...(referenceBand ? { referenceBand } : {}) });
    y = plotBottom + PANEL_GAP;
  }
  const plotTop = panels[0]?.plotTop ?? TOP_PAD;
  const plotBottom = panels[panels.length - 1]?.plotBottom ?? TOP_PAD;
  const times = model.timepoints.map((point) => point.value);
  const { plotLeft, plotRight } = plotLimits(times, layout);
  const timeLabels = placeTimeLabels(times, timeScale(times, plotLeft, plotRight), layout.width);
  const extraRow = timeLabels.some((label) => label.row === 1) ? TIME_LABEL_ROW : 0;
  return {
    model,
    width: layout.width,
    height: plotBottom + TIME_AXIS_HEIGHT + extraRow,
    plotLeft,
    plotRight,
    timeHitPad: TIME_HIT_PAD,
    plotTop,
    plotBottom,
    panels,
    timeLabels,
  };
};

export const panelY = (panel: VitalsPanelModel, value: number): number =>
  panel.plotBottom - ((value - panel.axis.min) / (panel.axis.max - panel.axis.min)) * (panel.plotBottom - panel.plotTop);

const text = (x: number, y: number, body: string, attributes: string): string =>
  `<text x="${fmt(x)}" y="${fmt(y)}" font-family="sans-serif" ${attributes}>${escapeXml(body)}</text>`;

const marker = (x: number, y: number, color: string, dashed: boolean): string =>
  `<line x1="${fmt(x)}" y1="${fmt(y)}" x2="${fmt(x + 18)}" y2="${fmt(y)}" stroke="${color}" stroke-width="2.5"${dashed ? ` stroke-dasharray="6 4"` : ""}/>` +
  // A point marker would hide the gaps that tell the dashed line apart.
  (dashed ? "" : `<circle cx="${fmt(x + 9)}" cy="${fmt(y)}" r="3" fill="#ffffff" stroke="${color}" stroke-width="2"/>`);

export const renderVitalsPanelsSvg = (spec: VitalsTrendSpec, size: VitalsPanelsSize = "regular"): string => {
  const layout = buildVitalsPanelsModel(spec, size);
  const { model, plotLeft, plotRight } = layout;
  const times = model.timepoints.map((point) => point.value);
  const mapX = timeScale(times, plotLeft, plotRight);
  const out: string[] = [];

  for (const panel of layout.panels) {
    const body: string[] = [];
    if (panel.referenceBand) {
      const top = panelY(panel, panel.referenceBand.high);
      const bottom = panelY(panel, panel.referenceBand.low);
      body.push(`<rect x="${fmt(plotLeft)}" y="${fmt(top)}" width="${fmt(plotRight - plotLeft)}" height="${fmt(bottom - top)}" fill="#f1f5f9" data-reference-band="true"/>`);
    }
    for (const tick of panel.axis.ticks) {
      const y = panelY(panel, tick);
      body.push(`<line x1="${fmt(plotLeft)}" y1="${fmt(y)}" x2="${fmt(plotRight)}" y2="${fmt(y)}" stroke="#e2e8f0" stroke-width="1"/>`);
      body.push(text(plotLeft - 7, y + 4, fmtNum(tick), `font-size="11" fill="#475569" text-anchor="end"`));
    }
    for (const time of times) {
      const x = mapX(time);
      body.push(`<line x1="${fmt(x)}" y1="${fmt(panel.plotTop)}" x2="${fmt(x)}" y2="${fmt(panel.plotBottom)}" stroke="#e2e8f0" stroke-width="1"/>`);
    }
    body.push(`<path d="M${fmt(plotLeft)} ${fmt(panel.plotTop)}V${fmt(panel.plotBottom)}H${fmt(plotRight)}" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`);

    const headerY = panel.headerTop + 15;
    const titleStyle = `font-size="13" font-weight="600" fill="#1e293b"`;
    if (panel.family === "bp") body.push(text(SIZES[size].titleLeft, headerY, panel.title, titleStyle));
    for (const { entry, left } of panel.legend) {
      const color = colorForStyleRole(entry.colorRole);
      const x = panel.family === "bp" && panel.legend.length === 1 ? SIZES[size].groupLeft : left + 4;
      const parts: string[] = [];
      if (panel.family !== "bp") {
        parts.push(marker(x, headerY - 4, color, false), text(x + 24, headerY, panel.title, titleStyle));
      } else {
        entry.vitals.forEach((vital, index) => {
          const offset = x + index * 60;
          parts.push(
            marker(offset, headerY - 4, color, vital === "dbp"),
            text(offset + 23, headerY, vital.toUpperCase(), `font-size="12" fill="#334155"`),
          );
        });
      }
      body.push(`<g class="vitals-panels-legend-entry" data-legend="${entry.key}">${parts.join("")}</g>`);
    }
    for (const series of panel.series) {
      const color = colorForStyleRole(series.colorRole);
      const points = series.points.map((point) => ({ x: mapX(times[point.timeIndex]), y: panelY(panel, point.value) }));
      body.push(
        `<g class="vitals-panels-series" data-vital="${series.vital}">` +
        `<polyline points="${points.map((point) => `${fmt(point.x)},${fmt(point.y)}`).join(" ")}" fill="none" stroke="${color}" stroke-width="2.5"${series.dashed ? ` stroke-dasharray="6 4"` : ""} stroke-linecap="round" stroke-linejoin="round"/>` +
        points.map((point) => `<circle cx="${fmt(point.x)}" cy="${fmt(point.y)}" r="3.5" fill="#ffffff" stroke="${color}" stroke-width="2"/>`).join("") +
        `</g>`,
      );
    }
    out.push(`<g data-vitals-family="${panel.family}" data-axis-min="${panel.axis.min}" data-axis-max="${panel.axis.max}">\n${body.join("\n")}\n</g>`);
  }

  for (const label of layout.timeLabels) {
    out.push(text(label.x, layout.plotBottom + 16 + label.row * TIME_LABEL_ROW, label.text, `font-size="12" fill="#475569" text-anchor="middle"`));
  }
  out.push(text((plotLeft + plotRight) / 2, layout.height - 8, model.timeUnit === "min" ? "Time (Minutes)" : "Time (Hours)", `font-size="13" font-weight="500" fill="#334155" text-anchor="middle"`));
  out.push(`<line x1="0" y1="${fmt(layout.plotTop)}" x2="0" y2="${fmt(layout.plotBottom)}" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3" opacity="0" data-guide-line="true"/>`);

  const label = `Vital signs trend: ${layout.panels.map((panel) => panel.title).join(", ")}`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${layout.width} ${fmt(layout.height)}" role="img" aria-label="${escapeXml(label)}" data-kind="vitals_trend" data-variant="panels">`,
    ...out,
    `</svg>`,
  ].join("\n");
};
