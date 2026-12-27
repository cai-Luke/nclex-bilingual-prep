import {
  drawRhythmStrip, limbLeads, renderLabelledRhythmStrip, rhythmStripModule,
  type LimbLead, type RhythmStripVisual,
} from "../kinds/rhythmStrip";
import type { VisualError } from "../registry";
import { ECG_SCALE, fmt } from "../primitives/graphPaper";

// These are preview options, deliberately separate from the bank's RhythmStripVisual.
// A registered renderer never reads them from question or import data.
export type StripOptions = { lead?: LimbLead; stOffsetMv?: number };

const intervals = ({ prSec = 0.16, qrsSec = 0.08, qtSec = 0.36, rateBpm }: RhythmStripVisual) =>
  ({ pr: prSec, qrs: qrsSec, qt: qtSec, rr: 60 / rateBpm });

export function validateStripPreview(strip: RhythmStripVisual, { lead, stOffsetMv }: StripOptions): VisualError[] {
  const errors = rhythmStripModule.validate(strip);
  if (lead !== undefined && !limbLeads.includes(lead)) {
    errors.push({ path: "lead", code: "bad_lead", message: "must be I, II or III" });
  }
  if (stOffsetMv === undefined) return errors;
  if (!Number.isFinite(stOffsetMv) || Math.abs(stOffsetMv) > 0.2) {
    errors.push({ path: "stOffsetMv", code: "bad_offset", message: "must be finite and within ±0.2 mV" });
  }
  const { pr, qrs, qt, rr } = intervals(strip);
  if (strip.rhythm !== "sinus" || strip.pacer !== undefined || qrs > 0.1) {
    errors.push({ path: "stOffsetMv", code: "unsupported_beat", message: "requires unpaced sinus with QRS ≤ 0.10 s" });
  }
  // Leave a PR baseline, 80 ms of ST, room for the T wave and a TP baseline.
  if (pr < 0.12 || qt < qrs + 0.2 - 1e-9 || rr < pr + qt + 0.04 - 1e-9) {
    errors.push({ path: "stOffsetMv", code: "insufficient_space", message: "intervals do not fit distinct P, QRS, ST and T waves" });
  }
  return errors;
}

export function renderStripPreview(strip: RhythmStripVisual, options: StripOptions = {}): string {
  const errors = validateStripPreview(strip, options);
  if (errors.length) throw new RangeError(errors.map(e => e.message).join(", "));
  const { lead, stOffsetMv } = options;
  if (stOffsetMv === undefined) return renderLabelledRhythmStrip(strip, lead);

  // The legacy Gaussian T wave has a long tail through the QRS. Use finite
  // segments for *both* comparison strips so TP and Q onset are exactly zero.
  const { pr, qrs, qt, rr } = intervals(strip);
  const duration = strip.durationSec ?? 6;
  const beats = 1 + Math.floor((duration - pr - qt - 0.04) / rr);
  const margin = (duration - (beats - 1) * rr - pr - qt) / 2;
  return drawRhythmStrip(strip, (plot) => {
    // Sample at 4 ms and include exact landmarks between samples.
    const curve = (start: number, end: number, from: number, to: number) => {
      for (let t = start + 0.004; t < end - 1e-9; t += 0.004) {
        const phase = (t - start) / (end - start);
        plot(t, from + (to - from) * (1 - Math.cos(Math.PI * phase)) / 2);
      }
      plot(end, to);
    };
    plot(0, 0);
    for (let i = 0; i < beats; i++) {
      const p = margin + i * rr;
      const q = p + pr;
      const j = q + qrs;
      const tEnd = q + qt;
      const tPeak = j + 0.08 + (tEnd - j - 0.08) * 0.55;
      plot(p, 0);
      curve(p, p + 0.045, 0, 0.14);
      curve(p + 0.045, p + 0.09, 0.14, 0);
      plot(q, 0);
      plot(q + qrs * 0.2, -0.12);
      plot(q + qrs * 0.46, 1);
      plot(q + qrs * 0.72, -0.25);
      plot(j, stOffsetMv);
      plot(j + 0.08, stOffsetMv);
      curve(j + 0.08, tPeak, stOffsetMv, 0.38);
      curve(tPeak, tEnd, 0.38, 0);
    }
    plot(duration, 0);
  }, lead);
}

export const comparisonStrip: RhythmStripVisual = { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, durationSec: 3 };
export const stripOptions = [{ lead: "II", stOffsetMv: 0.2 }, { lead: "II", stOffsetMv: 0 }] satisfies StripOptions[];

// Describe the drawn geometry, without naming a finding or assigning a cause.
export function describeComparison({ lead, stOffsetMv }: Required<StripOptions>, bilingual: boolean) {
  const boxes = fmt(Math.abs(stOffsetMv) * ECG_SCALE.gainMmPerMv / ECG_SCALE.smallBoxMm);
  const relative = stOffsetMv === 0 ? "level with" : `${boxes} small squares ${stOffsetMv > 0 ? "above" : "below"}`;
  const position = stOffsetMv === 0 ? "与两次心搏之间的基线齐平" : `比两次心搏之间的基线${stOffsetMv > 0 ? "高" : "低"} ${boxes} 小格`;
  const en = `Lead ${lead}. After each narrow spike, a short flat section lies ${relative} the line between beats. A rounded wave follows.`;
  return bilingual ? `${en} ${lead} 导联。每个窄尖波后有一小段水平线，${position}，随后是一个圆钝的波。` : en;
}
