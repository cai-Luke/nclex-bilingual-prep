import type { RhythmStripVisual } from "./rhythmStrip";
import type { VisualError } from "../registry";
import { ECG_SCALE, fmt } from "../primitives/graphPaper";

export const limbLeads = ["I", "II", "III"] as const;
export type LimbLead = (typeof limbLeads)[number];

export const hasStripFields = (s: RhythmStripVisual) =>
  s.lead !== undefined || s.stOffsetMv !== undefined || s.tWave !== undefined;

const intervals = ({ prSec = 0.16, qrsSec = 0.08, qtSec = 0.36, rateBpm, tWave }: RhythmStripVisual) =>
  ({ pr: prSec, qrs: qrsSec, qt: qtSec, rr: 60 / rateBpm, tail: tWave === "flat_with_u" ? 0.18 : 0 });

export function validateStripFields(strip: RhythmStripVisual): VisualError[] {
  const { lead, stOffsetMv, tWave } = strip;
  const errors: VisualError[] = [];
  if (lead !== undefined && !limbLeads.includes(lead)) {
    errors.push({ path: "lead", code: "bad_lead", message: "must be I, II or III" });
  }
  if (stOffsetMv === undefined && tWave === undefined) return errors;
  if (stOffsetMv !== undefined && (!Number.isFinite(stOffsetMv) || Math.abs(stOffsetMv) > 0.2)) {
    errors.push({ path: "stOffsetMv", code: "bad_offset", message: "must be finite and within ±0.2 mV" });
  }
  if (tWave !== undefined) {
    if (tWave !== "flat_with_u" && tWave !== "peaked") {
      errors.push({ path: "tWave", code: "bad_t_wave", message: "must be flat_with_u or peaked" });
    }
    if (stOffsetMv !== undefined) {
      errors.push({ path: "tWave", code: "mixed_cues", message: "do not combine with an ST offset" });
    }
    if (strip.rateBpm < 60 || strip.rateBpm > 90) {
      errors.push({ path: "rateBpm", code: "wave_rate", message: "T-wave variants require 60–90 bpm" });
    }
  }
  const { pr, qrs, qt, rr, tail } = intervals(strip);
  const path = tWave === undefined ? "stOffsetMv" : "tWave";
  if (strip.rhythm !== "sinus" || strip.pacer !== undefined || qrs > 0.1) {
    errors.push({ path, code: "unsupported_beat", message: "requires unpaced sinus with QRS ≤ 0.10 s" });
  }
  // PR baseline, 80 ms of ST, T, optional 40 ms gap + 140 ms U and TP baseline.
  if (pr < 0.12 || qt < qrs + 0.2 - 1e-9 || rr < pr + qt + tail + 0.04 - 1e-9) {
    errors.push({ path, code: "insufficient_space", message: "intervals do not fit distinct waves" });
  }
  return errors;
}

// Use finite segments so TP and Q onset are exactly zero. The legacy
// Gaussian path is untouched for strips without these shape fields.
export function plotRepolarization(strip: RhythmStripVisual, plot: (t: number, mv: number) => void) {
  const { pr, qrs, qt, rr, tail } = intervals(strip);
  const { stOffsetMv = 0, durationSec = 6, tWave } = strip;
  const beats = 1 + Math.floor((durationSec - pr - qt - tail - 0.04) / rr);
  const margin = (durationSec - (beats - 1) * rr - pr - qt - tail) / 2;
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
    if (tWave === "peaked") {
      // Symmetric, three small boxes wide with a sharp apex.
      for (let k = -15; k <= 15; k++) {
        plot(tEnd - 0.06 + k * 0.004, 0.9 * (1 - Math.abs(k) / 15) ** 1.5);
      }
    } else {
      const amplitude = tWave === "flat_with_u" ? 0.055 : 0.38;
      plot(j + 0.08, stOffsetMv);
      curve(j + 0.08, tPeak, stOffsetMv, amplitude);
      curve(tPeak, tEnd, amplitude, 0);
      if (tail) {
        plot(tEnd + 0.04, 0);
        curve(tEnd + 0.04, tEnd + 0.11, 0, 0.22);
        curve(tEnd + 0.11, tEnd + tail, 0.22, 0);
      }
    }
  }
  plot(durationSec, 0);
}

export function describeStrip(s: RhythmStripVisual) {
  const { lead, stOffsetMv = 0, tWave } = s;
  const boxes = fmt(Math.abs(stOffsetMv) * ECG_SCALE.gainMmPerMv / ECG_SCALE.smallBoxMm);
  const rr = fmt(60 / s.rateBpm * ECG_SCALE.paperSpeedMmPerSec);
  const en = `${lead ? `Lead ${lead}. ` : ""}25 mm/s, 10 mm/mV. A small rounded wave precedes each narrow spike. The spikes are ${rr} small squares apart. `;
  const zh = `${lead ? `${lead} 导联。` : ""}走纸速度 25 毫米/秒，增益 10 毫米/毫伏。每个窄尖波前有一个小圆波，相邻尖波相隔 ${rr} 小格。`;
  if (tWave === "flat_with_u") return {
    en: en + "After each spike the line rises about half a small square, returns to baseline and then forms a separate rounded rise just over two squares high.",
    zh: zh + "每个尖波后，曲线先隆起约半小格，回到基线后又出现一个独立的圆波，高度略超过两小格。",
  };
  if (tWave === "peaked") return {
    en: en + "After each spike, the line returns to baseline, then rises nine small squares to a point and falls symmetrically. Its base spans three small squares.",
    zh: zh + "每个尖波后，曲线回到基线，随后上升九小格至尖顶，再对称下降，底部宽三小格。",
  };
  const relative = stOffsetMv === 0 ? "level with" : `${boxes} small squares ${stOffsetMv > 0 ? "above" : "below"}`;
  const position = stOffsetMv === 0 ? "与两次心搏之间的基线齐平" : `比两次心搏之间的基线${stOffsetMv > 0 ? "高" : "低"} ${boxes} 小格`;
  return {
    en: en + `After each spike, a short flat section lies ${relative} the line between beats. A rounded wave follows.`,
    zh: zh + `每个尖波后有一小段水平线，${position}，随后是一个圆钝的波。`,
  };
}
