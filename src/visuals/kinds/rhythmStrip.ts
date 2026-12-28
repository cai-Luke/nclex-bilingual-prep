import { checkPicture } from "../primitives/picture";
import { hasStripFields, plotRepolarization, validateStripFields, describeStrip, type LimbLead } from "./repolarization";
export { limbLeads, type LimbLead } from "./repolarization";
import { escapeXml } from "../primitives/escapeXml";
import { mulberry32, type Rng } from "../primitives/prng";
import { fmt, mvToPx, pxPerMv, pxPerSec, renderGrid, secondsToPx } from "../primitives/graphPaper";
import { registerVisual, type VisualError, type VisualKindModule } from "../registry";

// ---------------------------------------------------------------------------
// Spec type (declared here so the union in ../types.ts is the only shared edit)
// ---------------------------------------------------------------------------

export type RhythmClass =
  | "sinus"
  | "sinus_brady"
  | "sinus_tach"
  | "afib"
  | "aflutter"
  | "svt"
  | "avb_1"
  | "avb_2_mobitz1"
  | "avb_2_mobitz2"
  | "avb_3"
  | "pvc"
  | "vtach"
  | "vfib"
  | "asystole";

export type PacerFinding = "capture" | "failure_to_capture" | "failure_to_sense" | "failure_to_pace";

export type RhythmStripVisual = {
  kind: "rhythm_strip";
  rhythm: RhythmClass;
  lead?: LimbLead;
  stOffsetMv?: number;
  tWave?: "flat_with_u" | "peaked";
  rateBpm: number;
  durationSec?: number;
  seed?: number;
  calibrationPulse?: boolean;
  atrialRateBpm?: number;
  conductionRatio?: number;
  prSec?: number;
  qrsSec?: number;
  qtSec?: number;
  /** pvc only: number of isolated premature ventricular complexes (integer 1-3, default 1). */
  ectopicCount?: number;
  pacer?: {
    mode: "ventricular";
    setRateBpm: number;
    captureLatencySec?: number;
    spikeTimesSec: number[];
    capturedSpikeTimesSec: number[];
    finding: PacerFinding;
  };
  caption?: {
    en: string;
    zh?: string;
  };
};

export const rhythmClasses = [
  "sinus",
  "sinus_brady",
  "sinus_tach",
  "afib",
  "aflutter",
  "svt",
  "avb_1",
  "avb_2_mobitz1",
  "avb_2_mobitz2",
  "avb_3",
  "pvc",
  "vtach",
  "vfib",
  "asystole",
] as const satisfies readonly RhythmClass[];

const pacerFindings = ["capture", "failure_to_capture", "failure_to_sense", "failure_to_pace"] as const satisfies readonly PacerFinding[];

// ---------------------------------------------------------------------------
// Deterministic ECG renderer (relocated verbatim; math/scaling unchanged)
// ---------------------------------------------------------------------------

type NormalizedRhythmStripVisual = Required<
  Pick<RhythmStripVisual, "kind" | "rhythm" | "rateBpm" | "durationSec" | "seed" | "calibrationPulse">
> &
  Omit<RhythmStripVisual, "kind" | "rhythm" | "rateBpm" | "durationSec" | "seed" | "calibrationPulse" | "pacer"> & {
    pacer?: Omit<NonNullable<RhythmStripVisual["pacer"]>, "captureLatencySec"> & {
      captureLatencySec: number;
    };
  };

export type RhythmStripBeat = {
  rSec: number;
  pSec?: number;
  tSec?: number;
  pAmpMv?: number;
  rAmpMv: number;
  qrsSec: number;
  wide?: boolean;
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const normalizeSpec = (spec: RhythmStripVisual): NormalizedRhythmStripVisual => ({
  ...spec,
  durationSec: spec.durationSec ?? 6,
  seed: spec.seed ?? 0,
  calibrationPulse: spec.calibrationPulse ?? true,
  pacer: spec.pacer ? { ...spec.pacer, captureLatencySec: spec.pacer.captureLatencySec ?? 0.08 } : undefined,
});

const rhythmDefaults = (rhythm: RhythmClass) => {
  if (rhythm === "avb_1") return { prSec: 0.24, qrsSec: 0.08, qtSec: 0.36 };
  if (rhythm === "vtach") return { prSec: 0.16, qrsSec: 0.16, qtSec: 0.42 };
  if (rhythm === "avb_3") return { prSec: 0.16, qrsSec: 0.12, qtSec: 0.42 };
  return { prSec: 0.16, qrsSec: 0.08, qtSec: 0.36 };
};

const gaussian = (timeSec: number, centerSec: number, sigmaSec: number, ampMv: number) => {
  const z = (timeSec - centerSec) / sigmaSec;
  return ampMv * Math.exp(-0.5 * z * z);
};

const sawtooth = (phase: number) => 2 * (phase - Math.floor(phase + 0.5));

const buildRegularRPeaks = (rateBpm: number, durationSec: number, startSec = 0.8) => {
  if (rateBpm <= 0) return [];
  const rrSec = 60 / rateBpm;
  const peaks: number[] = [];
  for (let rSec = startSec; rSec < durationSec + 0.3; rSec += rrSec) peaks.push(rSec);
  return peaks;
};

const buildIrregularRPeaks = (rateBpm: number, durationSec: number, rng: Rng) => {
  const meanRrSec = 60 / Math.max(rateBpm, 20);
  const peaks: number[] = [];
  let rSec = 0.55 + rng() * 0.25;
  while (rSec < durationSec + 0.3) {
    peaks.push(rSec);
    const jitter = 0.62 + rng() * 0.78;
    rSec += clamp(meanRrSec * jitter, 0.28, 1.8);
  }
  return peaks;
};

export const buildRenderContext = (spec: NormalizedRhythmStripVisual): { rng: Rng; rngValues: readonly number[] } => {
  const rng = mulberry32(spec.seed);
  const rngValues = [rng(), rng(), rng(), rng()];
  return { rng, rngValues };
};

const PVC_COUPLING = 0.6;
const PVC_QRS_SEC = 0.16;

// The sinus beat after the last PVC must end at least this far before the
// strip end. Slot times accumulate R-R in floating point (100 bpm: 3.1500000000000004
// against a 3.15 limit), so the comparison carries a tiny tolerance (FB01 #247 r3, R1).
export const PVC_END_MARGIN_SEC = 0.2;
export const PVC_SLOT_EPSILON_SEC = 1e-9;

/**
 * Sinus-slot indexes replaced by PVCs. A slot is eligible when it has a sinus
 * beat before it and one after it inside the strip (so the premature timing
 * and the compensatory pause are both visible). PVCs are spread evenly across
 * the eligible slots and never adjacent (isolated, not couplets).
 *
 * The even-spread greedy pick is kept whenever it succeeds (promoted strips
 * render unchanged). When it comes up short but a non-adjacent placement
 * exists (e.g. 75 bpm, 6 s, 3 PVCs), a feasibility-aware fallback picks the
 * non-adjacent set closest to the even-spread targets (FB01 #247 r2, R1).
 */
export const pvcSlotIndexes = (slots: readonly number[], rrSec: number, durationSec: number, count: number): number[] => {
  const eligible = slots
    .map((slotSec, index) => ({ slotSec, index }))
    .filter(({ index, slotSec }) => index >= 1 && slotSec + rrSec <= durationSec - PVC_END_MARGIN_SEC + PVC_SLOT_EPSILON_SEC)
    .map(({ index }) => index);
  const targets: number[] = [];
  const picked: number[] = [];
  for (let k = 1; k <= count; k += 1) {
    const target = Math.round((k * (eligible.length + 1)) / (count + 1)) - 1;
    targets.push(eligible[target] ?? eligible[eligible.length - 1] ?? 0);
    const candidates = [...eligible].sort((a, b) => Math.abs(a - eligible[target]) - Math.abs(b - eligible[target]) || a - b);
    const choice = candidates.find((index) => picked.every((other) => Math.abs(other - index) >= 2));
    if (choice !== undefined) picked.push(choice);
  }
  if (picked.length === count) return picked.sort((a, b) => a - b);

  // Fallback: exhaustive search over non-adjacent ascending sets, scored by
  // distance from the even-spread targets (ties -> earliest set).
  let best: number[] | null = null;
  let bestCost = Number.POSITIVE_INFINITY;
  const walk = (start: number, chosen: number[]) => {
    if (chosen.length === count) {
      const cost = chosen.reduce((sum, index, k) => sum + Math.abs(index - targets[k]), 0);
      if (cost < bestCost) {
        bestCost = cost;
        best = [...chosen];
      }
      return;
    }
    for (let i = start; i < eligible.length; i += 1) {
      const index = eligible[i];
      if (chosen.length > 0 && index - chosen[chosen.length - 1] < 2) continue;
      chosen.push(index);
      walk(i + 1, chosen);
      chosen.pop();
    }
  };
  walk(0, []);
  return best ?? picked.sort((a, b) => a - b);
};

export const buildIntrinsicBeats = (spec: NormalizedRhythmStripVisual, rng: Rng): RhythmStripBeat[] => {
  const defaults = rhythmDefaults(spec.rhythm);
  const prSec = spec.prSec ?? defaults.prSec;
  const qrsSec = spec.qrsSec ?? defaults.qrsSec;
  const qtSec = spec.qtSec ?? defaults.qtSec;
  const beats: RhythmStripBeat[] = [];

  // Synthetic morphology map for review:
  // sinus family/AVB1 = P before each narrow QRS; AF = irregular narrow QRS with fibrillatory baseline;
  // flutter = regular narrow QRS over sawtooth atrial activity; SVT = fast regular narrow QRS with hidden P;
  // Mobitz I/II = repeated P waves with dropped QRS patterns; AVB3 = independent P waves plus escape QRS;
  // PVC/VT = wide complexes; VF/asystole are baseline-only rhythms handled outside beat composition.
  const pushSinusBeat = (rSec: number, overrides: Partial<RhythmStripBeat> = {}) => {
    beats.push({
      rSec,
      pSec: rSec - prSec,
      tSec: rSec + qtSec * 0.58,
      pAmpMv: 0.16,
      rAmpMv: 1.0,
      qrsSec,
      ...overrides,
    });
  };

  if (spec.rhythm === "vfib" || spec.rhythm === "asystole") return beats;

  if (spec.rhythm === "afib") {
    buildIrregularRPeaks(spec.rateBpm, spec.durationSec, rng).forEach((rSec) =>
      beats.push({ rSec, tSec: rSec + qtSec * 0.55, rAmpMv: 0.9, qrsSec }),
    );
    return beats;
  }

  if (spec.rhythm === "aflutter" || spec.rhythm === "svt") {
    buildRegularRPeaks(spec.rateBpm, spec.durationSec, spec.rhythm === "svt" ? 0.55 : 0.7).forEach((rSec) =>
      beats.push({ rSec, tSec: rSec + qtSec * 0.54, rAmpMv: spec.rhythm === "svt" ? 0.85 : 0.95, qrsSec }),
    );
    return beats;
  }

  if (spec.rhythm === "avb_2_mobitz1") {
    const atrialRate = spec.atrialRateBpm ?? Math.max(spec.rateBpm * 1.33, 72);
    const ppSec = 60 / atrialRate;
    let pSec = 0.48;
    let groupIndex = 0;
    while (pSec < spec.durationSec) {
      if (groupIndex % 4 !== 3) {
        const progressivePr = [0.16, 0.22, 0.3][groupIndex % 4] ?? 0.2;
        pushSinusBeat(pSec + progressivePr, { pSec, qrsSec, rAmpMv: 0.95 });
      }
      pSec += ppSec;
      groupIndex += 1;
    }
    return beats;
  }

  if (spec.rhythm === "avb_2_mobitz2") {
    const atrialRate = spec.atrialRateBpm ?? Math.max(spec.rateBpm * 1.5, 78);
    const ppSec = 60 / atrialRate;
    let pSec = 0.45;
    let index = 0;
    while (pSec < spec.durationSec) {
      if (index % 3 !== 2) pushSinusBeat(pSec + prSec, { pSec, qrsSec, rAmpMv: 0.95 });
      pSec += ppSec;
      index += 1;
    }
    return beats;
  }

  if (spec.rhythm === "avb_3") {
    buildRegularRPeaks(spec.rateBpm, spec.durationSec, 0.9).forEach((rSec) =>
      beats.push({ rSec, tSec: rSec + qtSec * 0.6, rAmpMv: 0.85, qrsSec: spec.qrsSec ?? 0.12, wide: true }),
    );
    return beats;
  }

  if (spec.rhythm === "pvc") {
    // Underlying sinus beats keep a narrow QRS (spec.qrsSec applies to them).
    // Each PVC replaces one sinus slot: it fires early, at PVC_COUPLING of the
    // sinus R-R interval after the preceding sinus beat, and the next sinus
    // beat stays on schedule, so a full compensatory pause follows.
    const rrSec = 60 / spec.rateBpm;
    const slots = buildRegularRPeaks(spec.rateBpm, spec.durationSec, 0.75);
    const ectopicSlots = pvcSlotIndexes(slots, rrSec, spec.durationSec, spec.ectopicCount ?? 1);
    slots.forEach((slotSec, index) => {
      if (!ectopicSlots.includes(index)) {
        pushSinusBeat(slotSec);
        return;
      }
      const rSec = slots[index - 1] + rrSec * PVC_COUPLING;
      beats.push({ rSec, tSec: rSec + 0.34, rAmpMv: 1.35, qrsSec: PVC_QRS_SEC, wide: true });
    });
    return beats.sort((left, right) => left.rSec - right.rSec);
  }

  if (spec.rhythm === "vtach") {
    buildRegularRPeaks(spec.rateBpm, spec.durationSec, 0.35).forEach((rSec) =>
      beats.push({ rSec, tSec: rSec + 0.2, rAmpMv: 1.25, qrsSec: spec.qrsSec ?? 0.16, wide: true }),
    );
    return beats;
  }

  buildRegularRPeaks(spec.rateBpm, spec.durationSec).forEach((rSec) => pushSinusBeat(rSec));
  return beats;
};

export const composeRenderBeats = (spec: NormalizedRhythmStripVisual, rng: Rng): RhythmStripBeat[] => {
  const beats = buildIntrinsicBeats(spec, rng);
  if (spec.pacer) {
    const pacer = spec.pacer;
    pacer.capturedSpikeTimesSec.forEach((spikeTimeSec) => {
      beats.push({
        rSec: spikeTimeSec + pacer.captureLatencySec,
        tSec: spikeTimeSec + pacer.captureLatencySec + 0.34,
        rAmpMv: 1.18,
        qrsSec: spec.qrsSec ?? rhythmDefaults(spec.rhythm).qrsSec,
        wide: true,
      });
    });
  }
  return beats.sort((left, right) => left.rSec - right.rSec);
};

const atrialPWaveMv = (timeSec: number, spec: NormalizedRhythmStripVisual) => {
  // Conducted Mobitz P waves already belong to their ventricular beats. Add
  // only the nonconducted atrial events here, keeping them out of ventricular
  // beat counts and pacer sensing/gap checks.
  if (spec.rhythm === "avb_2_mobitz1" || spec.rhythm === "avb_2_mobitz2") {
    const mobitz1 = spec.rhythm === "avb_2_mobitz1";
    const atrialRate = spec.atrialRateBpm ?? Math.max(spec.rateBpm * (mobitz1 ? 1.33 : 1.5), mobitz1 ? 72 : 78);
    const ppSec = 60 / atrialRate;
    const groupSize = mobitz1 ? 4 : 3;
    let value = 0;
    let index = 0;
    for (let pSec = mobitz1 ? 0.48 : 0.45; pSec < spec.durationSec; pSec += ppSec) {
      if (index % groupSize === groupSize - 1) value += gaussian(timeSec, pSec, 0.045, 0.16);
      index += 1;
    }
    return value;
  }
  if (spec.rhythm !== "avb_3") return 0;
  const atrialRate = spec.atrialRateBpm ?? Math.max(spec.rateBpm * 1.8, 78);
  const ppSec = 60 / atrialRate;
  let value = 0;
  for (let pSec = 0.28; pSec < spec.durationSec + ppSec; pSec += ppSec) {
    value += gaussian(timeSec, pSec, 0.04, 0.14);
  }
  return value;
};

const rhythmBaselineMv = (timeSec: number, spec: NormalizedRhythmStripVisual, rngValues: readonly number[]) => {
  if (spec.rhythm === "asystole") {
    return 0.012 * Math.sin(timeSec * 2 * Math.PI * 0.7);
  }
  if (spec.rhythm === "vfib") {
    const f1 = 4.5 + rngValues[0] * 2.5;
    const f2 = 8 + rngValues[1] * 5;
    const f3 = 13 + rngValues[2] * 4;
    return (
      0.36 * Math.sin(timeSec * 2 * Math.PI * f1) +
      0.22 * Math.sin(timeSec * 2 * Math.PI * f2 + 1.7) +
      0.13 * Math.sin(timeSec * 2 * Math.PI * f3 + 0.4)
    );
  }
  if (spec.rhythm === "afib") {
    return 0.045 * Math.sin(timeSec * 2 * Math.PI * 7.5) + 0.025 * Math.sin(timeSec * 2 * Math.PI * 11.7 + 0.8);
  }
  if (spec.rhythm === "aflutter") {
    const atrialRate = spec.atrialRateBpm ?? spec.rateBpm * (spec.conductionRatio ?? 4);
    const phase = (timeSec * atrialRate) / 60;
    return -0.16 * sawtooth(phase);
  }
  return 0;
};

const beatMvAt = (timeSec: number, beat: RhythmStripBeat) => {
  let value = 0;
  if (beat.pSec !== undefined) value += gaussian(timeSec, beat.pSec, 0.045, beat.pAmpMv ?? 0.14);
  const qrsSigma = beat.qrsSec / (beat.wide ? 4.8 : 7.5);
  value += gaussian(timeSec, beat.rSec - beat.qrsSec * 0.22, qrsSigma, beat.wide ? -0.35 : -0.18);
  value += gaussian(timeSec, beat.rSec, qrsSigma * 0.7, beat.rAmpMv);
  value += gaussian(timeSec, beat.rSec + beat.qrsSec * 0.24, qrsSigma, beat.wide ? -0.65 : -0.28);
  if (beat.tSec !== undefined) value += gaussian(timeSec, beat.tSec, beat.wide ? 0.11 : 0.13, beat.wide ? -0.18 : 0.28);
  return value;
};

const pacerSpikeMv = (timeSec: number, spec: NormalizedRhythmStripVisual) => {
  if (!spec.pacer) return 0;
  return spec.pacer.spikeTimesSec.reduce(
    (sum, spikeTimeSec) => sum + gaussian(timeSec, spikeTimeSec, 0.01, 2.4),
    0,
  );
};

/** Unclamped trace voltage at one instant: the exact sum the renderer draws. */
export const traceMvAt = (
  timeSec: number,
  spec: NormalizedRhythmStripVisual,
  rngValues: readonly number[],
  beats: readonly RhythmStripBeat[],
) => {
  let mv = rhythmBaselineMv(timeSec, spec, rngValues) + atrialPWaveMv(timeSec, spec) + pacerSpikeMv(timeSec, spec);
  beats.forEach((beat) => {
    mv += beatMvAt(timeSec, beat);
  });
  return mv;
};

const renderCalibrationPulse = (x: number, baselineY: number) => {
  const topY = baselineY - mvToPx(1);
  const width = secondsToPx(0.2);
  const foot = secondsToPx(0.04);
  return `<path d="M ${fmt(x)} ${fmt(baselineY)} h ${fmt(foot)} v ${fmt(-mvToPx(1))} h ${fmt(width)} v ${fmt(mvToPx(1))} h ${fmt(foot)}" fill="none" stroke="#263238" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-calibration-mv="1" data-calibration-sec="0.2" data-calibration-top-y="${fmt(topY)}"/>`;
};

// All traces use the same paper and calibration pulse.
export const drawRhythmStrip = (
  spec: RhythmStripVisual,
  drawTrace: (plot: (timeSec: number, mv: number) => void) => void,
  lead?: LimbLead,
) => {
  const { calibrationPulse, durationSec, rhythm } = normalizeSpec(spec);
  const leftPadding = calibrationPulse ? 72 : 18;
  const rightPadding = 18;
  const topPadding = 18;
  const traceHeight = 150;
  const width = leftPadding + secondsToPx(durationSec) + rightPadding;
  const height = topPadding * 2 + traceHeight;
  const baselineY = topPadding + traceHeight / 2;
  const points: string[] = [];
  drawTrace((timeSec, mv) => {
    const x = leftPadding + secondsToPx(timeSec);
    const y = baselineY - mvToPx(clamp(mv, -1.4, 1.7));
    points.push(`${fmt(x)},${fmt(y)}`);
  });

  const grid = renderGrid(width, height);
  const calibration = calibrationPulse ? renderCalibrationPulse(18, baselineY) : "";
  const label = lead ? `<text x="18" y="23" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#1f2933">${escapeXml(lead)}</text>` : "";
  const trace = `<polyline points="${points.join(" ")}" fill="none" stroke="#1f2933" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(width)} ${fmt(height)}" role="img" aria-label="ECG rhythm strip${lead ? `, lead ${escapeXml(lead)}` : ""}" data-kind="rhythm_strip" data-rhythm="${rhythm}" data-duration-sec="${fmt(durationSec)}" data-px-per-sec="${fmt(pxPerSec)}" data-px-per-mv="${fmt(pxPerMv)}">${grid}${label}${calibration}${trace}</svg>`;
};

export const renderLabelledRhythmStrip = (input: RhythmStripVisual, lead?: LimbLead): string => {
  const spec = normalizeSpec(input);
  const { rng, rngValues } = buildRenderContext(spec);
  const beats = composeRenderBeats(spec, rng);
  const sampleStepSec = 0.004;
  return drawRhythmStrip(spec, (plot) => {
    for (let timeSec = 0; timeSec <= spec.durationSec + sampleStepSec / 2; timeSec += sampleStepSec) {
      plot(timeSec, traceMvAt(timeSec, spec, rngValues, beats));
    }
  }, lead);
};

export const renderRhythmStripSvg = (input: RhythmStripVisual): string => {
  if (!hasStripFields(input)) return renderLabelledRhythmStrip(input);
  const errors = validateRhythmStrip(input);
  if (errors.length) throw new RangeError(errors.map(e => e.message).join(", "));
  return input.stOffsetMv === undefined && input.tWave === undefined
    ? renderLabelledRhythmStrip(input, input.lead)
    : drawRhythmStrip(input, plot => plotRepolarization(input, plot), input.lead);
};

// ---------------------------------------------------------------------------
// Validation (reproduces the schema doc's rhythm-strip rules verbatim)
// ---------------------------------------------------------------------------

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const nonEmptyString = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

const isPacerFinding = (value: unknown): value is PacerFinding =>
  typeof value === "string" && pacerFindings.includes(value as PacerFinding);

const bounded = (
  value: unknown,
  path: string,
  min: number,
  max: number,
  code: string,
  errs: VisualError[],
  options: { integer?: boolean } = {},
) => {
  if (value === undefined) return;
  if (typeof value !== "number" || !Number.isFinite(value)) {
    errs.push({ path, code: `${code}_not_number`, message: "must be a number" });
    return;
  }
  if (options.integer && !Number.isInteger(value)) errs.push({ path, code: `${code}_not_integer`, message: "must be an integer" });
  if (value < min || value > max) errs.push({ path, code, message: `must be between ${min} and ${max}` });
};

const numericArray = (value: unknown, path: string, errs: VisualError[]) => {
  if (!Array.isArray(value)) {
    errs.push({ path, code: "pacer_array_required", message: "must be an array" });
    return null;
  }
  const numbers: number[] = [];
  value.forEach((entry, index) => {
    if (typeof entry !== "number" || !Number.isFinite(entry)) {
      errs.push({ path: `${path}[${index}]`, code: "pacer_time_not_number", message: "must be a number" });
    } else {
      numbers.push(entry);
    }
  });
  return numbers.length === value.length ? numbers : null;
};

const validateRhythmStrip = (spec: RhythmStripVisual): VisualError[] => {
  const errs: VisualError[] = [];
  const value = spec as Record<string, unknown>;

  if (!rhythmClasses.includes(value.rhythm as RhythmClass)) {
    errs.push({ path: "rhythm", code: "bad_rhythm_class", message: "is invalid" });
  }

  const rhythm = value.rhythm as RhythmClass | undefined;
  const minRate = rhythm === "vfib" || rhythm === "asystole" ? 0 : 20;
  bounded(value.rateBpm, "rateBpm", minRate, 300, "rate_out_of_range", errs);
  if (value.rateBpm === undefined) errs.push({ path: "rateBpm", code: "rate_required", message: "is required" });
  bounded(value.durationSec, "durationSec", 3, 12, "duration_out_of_range", errs);
  bounded(value.seed, "seed", 0, Number.MAX_SAFE_INTEGER, "seed_out_of_range", errs, { integer: true });
  bounded(value.atrialRateBpm, "atrialRateBpm", 20, 400, "atrial_rate_out_of_range", errs);
  bounded(value.conductionRatio, "conductionRatio", 1, 8, "conduction_ratio_out_of_range", errs, { integer: true });
  bounded(value.prSec, "prSec", 0.06, 0.4, "pr_out_of_range", errs);
  bounded(value.qrsSec, "qrsSec", 0.04, 0.24, "qrs_out_of_range", errs);
  bounded(value.qtSec, "qtSec", 0.16, 0.7, "qt_out_of_range", errs);
  bounded(value.ectopicCount, "ectopicCount", 1, 3, "ectopic_count_out_of_range", errs, { integer: true });
  if (value.ectopicCount !== undefined && rhythm !== "pvc") {
    errs.push({ path: "ectopicCount", code: "ectopic_count_requires_pvc", message: "is only valid when rhythm is pvc" });
  }

  if (value.pacer !== undefined) {
    if (!isRecord(value.pacer)) {
      errs.push({ path: "pacer", code: "pacer_not_object", message: "must be an object" });
    } else {
      const pacer = value.pacer;
      const durationSec = typeof value.durationSec === "number" && Number.isFinite(value.durationSec) ? value.durationSec : 6;
      const captureLatencySec =
        typeof pacer.captureLatencySec === "number" && Number.isFinite(pacer.captureLatencySec)
          ? pacer.captureLatencySec
          : 0.08;

      if (pacer.mode !== "ventricular") {
        errs.push({ path: "pacer.mode", code: "pacer_mode_invalid", message: "must be ventricular" });
      }
      bounded(pacer.setRateBpm, "pacer.setRateBpm", 20, 300, "pacer_set_rate_out_of_range", errs);
      if (pacer.setRateBpm === undefined) {
        errs.push({ path: "pacer.setRateBpm", code: "pacer_set_rate_required", message: "is required" });
      }
      bounded(pacer.captureLatencySec, "pacer.captureLatencySec", 0.03, 0.2, "pacer_latency_out_of_range", errs);
      if (!isPacerFinding(pacer.finding)) {
        errs.push({ path: "pacer.finding", code: "pacer_finding_invalid", message: "is invalid" });
      }

      const spikeTimes = numericArray(pacer.spikeTimesSec, "pacer.spikeTimesSec", errs);
      const capturedTimes = numericArray(pacer.capturedSpikeTimesSec, "pacer.capturedSpikeTimesSec", errs);

      if (spikeTimes && spikeTimes.length === 0) {
        errs.push({ path: "pacer.spikeTimesSec", code: "pacer_spikes_required", message: "must contain at least one spike" });
      }
      if (spikeTimes) {
        const seen = new Set<number>();
        spikeTimes.forEach((timeSec, index) => {
          if (timeSec < 0 || timeSec > durationSec) {
            errs.push({ path: `pacer.spikeTimesSec[${index}]`, code: "pacer_spike_time_out_of_range", message: `must be between 0 and ${durationSec}` });
          }
          if (seen.has(timeSec)) {
            errs.push({ path: `pacer.spikeTimesSec[${index}]`, code: "pacer_spike_time_duplicate", message: "must be unique" });
          }
          seen.add(timeSec);
        });
      }
      if (spikeTimes && capturedTimes) {
        const spikeSet = new Set(spikeTimes);
        const capturedSet = new Set<number>();
        capturedTimes.forEach((timeSec, index) => {
          if (!spikeSet.has(timeSec)) {
            errs.push({ path: `pacer.capturedSpikeTimesSec[${index}]`, code: "pacer_captured_spike_not_subset", message: "must also appear in spikeTimesSec" });
          }
          if (capturedSet.has(timeSec)) {
            errs.push({ path: `pacer.capturedSpikeTimesSec[${index}]`, code: "pacer_captured_spike_duplicate", message: "must be unique" });
          }
          capturedSet.add(timeSec);
          if (timeSec + captureLatencySec > durationSec) {
            errs.push({ path: `pacer.capturedSpikeTimesSec[${index}]`, code: "pacer_captured_qrs_out_of_range", message: "must leave room for capture before strip end" });
          }
        });
      }
    }
  }

  if (rhythm === "pvc") {
    if (value.pacer !== undefined) {
      errs.push({ path: "pacer", code: "pvc_pacer_unsupported", message: "PVC strips cannot carry a pacer; intrinsic PVCs and paced complexes are not modeled together" });
    }
    if (typeof value.qrsSec === "number" && value.qrsSec > PVC_SINUS_QRS_MAX_SEC) {
      errs.push({ path: "qrsSec", code: "pvc_sinus_qrs_not_narrow", message: `sets the underlying sinus QRS and must be at most ${PVC_SINUS_QRS_MAX_SEC} s on a PVC strip` });
    }
    if (typeof value.rateBpm === "number" && value.rateBpm > PVC_MAX_RATE_BPM) {
      errs.push({ path: "rateBpm", code: "pvc_rate_unsupported", message: `must be at most ${PVC_MAX_RATE_BPM} bpm on a PVC strip (above it the PVC T wave overlaps the next sinus beat)` });
    }
    if (errs.length === 0) errs.push(...pvcIntrinsicErrors(spec));
  }

  if (!errs.length && hasStripFields(spec)) errs.push(...validateStripFields(spec));
  if (value.calibrationPulse !== undefined && typeof value.calibrationPulse !== "boolean") {
    errs.push({ path: "calibrationPulse", code: "calibration_not_boolean", message: "must be a boolean" });
  }
  if (value.caption !== undefined) {
    if (!isRecord(value.caption) || !nonEmptyString(value.caption.en)) {
      errs.push({ path: "caption.en", code: "caption_en_required", message: "is required when caption is present" });
    } else if (value.caption.zh !== undefined && !nonEmptyString(value.caption.zh)) {
      errs.push({ path: "caption.zh", code: "caption_zh_empty", message: "must be non-empty when present" });
    }
  }

  return errs;
};

/** Largest sinus QRS the PVC kind accepts: its underlying complexes must stay narrow. */
export const PVC_SINUS_QRS_MAX_SEC = 0.1;
/**
 * Highest sinus rate the PVC model supports. Above it the fixed PVC T wave
 * collides with the next sinus P/QRS (the sampled checks below fail from
 * 124 bpm; a few higher rates pass only by coincidental overlap), so the
 * ceiling is explicit.
 */
export const PVC_MAX_RATE_BPM = 120;
/** Waveform floors that keep the documented PVC morphology visible on the drawn trace. */
export const PVC_DISCORDANT_T_MAX_MV = -0.1;
export const PVC_NEXT_P_MIN_MV = 0.08;
export const PVC_PRECEDING_T_MIN_MV = 0.15;

/**
 * Intrinsic PVC checks shared by every carrier (question, rationale visual,
 * case or stage exhibit) through the kind validator (FB01 #247 r2, R2/R3).
 * Count: the strip must fit the requested isolated PVCs. Timing: each PVC is
 * premature with a full compensatory pause. Morphology, sampled from the
 * drawn trace itself: the PVC's T wave is visibly negative (discordant), the
 * next sinus P wave is still visible, and the preceding sinus T wave is not
 * swallowed by the PVC.
 */
export const pvcIntrinsicErrors = (spec: RhythmStripVisual): VisualError[] => {
  const normalized = normalizeSpec(spec);
  const { rng, rngValues } = buildRenderContext(normalized);
  const beats = buildIntrinsicBeats(normalized, rng);
  const rrSec = 60 / normalized.rateBpm;
  const pvcs = beats.filter((beat) => beat.wide);
  const errors: VisualError[] = [];
  const push = (path: string, code: string, message: string) => {
    if (!errors.some((error) => error.code === code)) errors.push({ path, code, message });
  };
  if (pvcs.length !== (normalized.ectopicCount ?? 1)) {
    push("ectopicCount", "self_check_pvc_count_mismatch", `renders ${pvcs.length} PVCs; the strip is too short for the requested count`);
  }
  pvcs.forEach((pvc) => {
    const index = beats.indexOf(pvc);
    const before = beats[index - 1];
    const after = beats[index + 1];
    if (!before || before.wide || pvc.rSec - before.rSec > rrSec * 0.8) {
      push("rhythm", "self_check_pvc_not_premature", "each PVC must follow a sinus beat early (coupling under 80% of R-R)");
    }
    if (!before || !after || after.wide || Math.abs(after.rSec - before.rSec - 2 * rrSec) > 0.01) {
      push("rhythm", "self_check_pvc_no_compensatory_pause", "each PVC must be followed by a sinus beat after a full compensatory pause");
    }
    if (pvc.tSec !== undefined && traceMvAt(pvc.tSec, normalized, rngValues, beats) > PVC_DISCORDANT_T_MAX_MV) {
      push("rateBpm", "pvc_discordant_t_lost", "the PVC T wave is not visibly opposite the QRS at this rate");
    }
    if (after?.pSec !== undefined && traceMvAt(after.pSec, normalized, rngValues, beats) < PVC_NEXT_P_MIN_MV) {
      push("rateBpm", "pvc_next_p_obscured", "the sinus P wave after the PVC is hidden by the PVC T wave at this rate");
    }
    // The preceding sinus T must both peak before the PVC QRS begins (FB01 #247 r3,
    // R2: at long QT its modeled center can fall on or after the PVC R, where the
    // trace amplitude is the PVC's own upstroke) and stay visibly upright.
    if (
      before?.tSec !== undefined &&
      !before.wide &&
      (before.tSec >= pvc.rSec - pvc.qrsSec / 2 || traceMvAt(before.tSec, normalized, rngValues, beats) < PVC_PRECEDING_T_MIN_MV)
    ) {
      push("rateBpm", "pvc_on_preceding_t", "the PVC lands on the preceding sinus T wave at this rate");
    }
  });
  return errors;
};

export const selfCheckRhythmStrip = (spec: RhythmStripVisual, question: unknown): VisualError[] => {
  const value = spec as unknown as Record<string, unknown>;
  const errors: VisualError[] = [];
  if (hasStripFields(spec)) {
    const { rhythm, rateBpm, lead, stOffsetMv, tWave, pacer } = spec;
    errors.push(...checkPicture(question, {
      rhythm, rateBpm,
      ...(lead !== undefined && { lead }),
      ...(stOffsetMv !== undefined && { stOffsetMv }),
      ...(tWave !== undefined && { tWave }),
      ...(pacer && { pacerFinding: pacer.finding }),
    }));
  }
  // Intrinsic PVC count/timing/morphology is enforced by validateRhythmStrip
  // for every carrier; PVC strips cannot carry a pacer.
  if (value.rhythm === "pvc" || !isRecord(value.pacer)) return errors;

  const normalized = normalizeSpec(spec);
  const pacer = normalized.pacer;
  if (!pacer || !isPacerFinding(pacer.finding)) return errors;

  const meta = isRecord(question) && isRecord(question.meta) ? question.meta : {};
  if (!nonEmptyString(meta.visual_justification)) {
    errors.push({
      path: "meta.visual_justification",
      code: "self_check_missing_justification",
      message: "must be present and non-empty",
    });
  }

  const expected = isRecord(meta.expected) ? meta.expected : null;
  if (expected === null || !nonEmptyString(expected.pacerFinding)) {
    errors.push({
      path: "meta.expected.pacerFinding",
      code: "self_check_no_expected_cue",
      message: "must declare the pacer finding",
    });
  } else if (expected.pacerFinding !== pacer.finding) {
    errors.push({
      path: "meta.expected.pacerFinding",
      code: "self_check_pacer_finding_mismatch",
      message: "does not match the visual pacer finding",
    });
  }

  if (pacer.finding === "capture" && pacer.capturedSpikeTimesSec.length !== pacer.spikeTimesSec.length) {
    errors.push({
      path: "pacer.capturedSpikeTimesSec",
      code: "self_check_capture_incomplete",
      message: "must include every spike for capture",
    });
  }

  if (pacer.finding === "failure_to_capture" && pacer.capturedSpikeTimesSec.length >= pacer.spikeTimesSec.length) {
    errors.push({
      path: "pacer.capturedSpikeTimesSec",
      code: "self_check_failure_to_capture_absent",
      message: "must omit at least one spike for failure to capture",
    });
  }

  const { rng } = buildRenderContext(normalized);
  const intrinsicBeats = buildIntrinsicBeats(normalized, rng);
  if (pacer.finding === "failure_to_pace" && !hasPacingGap(intrinsicBeats, pacer.spikeTimesSec, pacer.setRateBpm, normalized.durationSec)) {
    errors.push({
      path: "pacer.spikeTimesSec",
      code: "self_check_failure_to_pace_absent",
      message: "must leave a programmed-rate interval without a spike",
    });
  }

  if (pacer.finding === "failure_to_sense" && !hasSpikeOnIntrinsicRepolarization(intrinsicBeats, pacer.spikeTimesSec)) {
    errors.push({
      path: "pacer.spikeTimesSec",
      code: "self_check_failure_to_sense_absent",
      message: "must place a spike on an intrinsic QRS/T window",
    });
  }

  return errors;
};

const hasPacingGap = (
  intrinsicBeats: readonly RhythmStripBeat[],
  spikeTimesSec: readonly number[],
  setRateBpm: number,
  durationSec: number,
) => {
  const sortedBeats = [...intrinsicBeats].sort((left, right) => left.rSec - right.rSec);
  const gapEdges =
    sortedBeats.length === 0
      ? [{ start: 0, end: durationSec }]
      : [
          { start: 0, end: sortedBeats[0].rSec },
          ...sortedBeats.slice(0, -1).map((beat, index) => ({ start: beat.rSec, end: sortedBeats[index + 1].rSec })),
          { start: sortedBeats[sortedBeats.length - 1].rSec, end: durationSec },
        ];
  const maxExpectedIntervalSec = 60 / setRateBpm;
  const sortedSpikes = [...spikeTimesSec].sort((left, right) => left - right);

  return gapEdges.some(({ start, end }) => {
    let segmentStart = start;
    for (const spikeTimeSec of sortedSpikes) {
      if (spikeTimeSec <= start || spikeTimeSec >= end) continue;
      if (spikeTimeSec - segmentStart > maxExpectedIntervalSec) return true;
      segmentStart = spikeTimeSec;
    }
    return end - segmentStart > maxExpectedIntervalSec;
  });
};

const hasSpikeOnIntrinsicRepolarization = (
  intrinsicBeats: readonly RhythmStripBeat[],
  spikeTimesSec: readonly number[],
) => {
  const epsilonSec = 0.04;
  return spikeTimesSec.some((spikeTimeSec) =>
    intrinsicBeats.some((beat) => {
      const windowStart = beat.rSec - beat.qrsSec - epsilonSec;
      const windowEnd = (beat.tSec ?? beat.rSec + beat.qrsSec) + 0.16 + epsilonSec;
      return spikeTimeSec >= windowStart && spikeTimeSec <= windowEnd;
    }),
  );
};

// ---------------------------------------------------------------------------
// Fixtures (the conformance harness runs these automatically)
// ---------------------------------------------------------------------------

const fixtures: VisualKindModule<RhythmStripVisual>["fixtures"] = {
  valid: [
    { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, durationSec: 6, seed: 42, prSec: 0.16, qrsSec: 0.08, qtSec: 0.36 },
    { kind: "rhythm_strip", rhythm: "afib", rateBpm: 134, seed: 33, qrsSec: 0.08, caption: { en: "Lead II rhythm strip" } },
    { kind: "rhythm_strip", rhythm: "vfib", rateBpm: 0, seed: 5 },
    { kind: "rhythm_strip", rhythm: "asystole", rateBpm: 0 },
    { kind: "rhythm_strip", rhythm: "aflutter", rateBpm: 75, atrialRateBpm: 300, conductionRatio: 4, caption: { en: "On admission", zh: "入院时" } },
    { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 70, durationSec: 6, seed: 7, qrsSec: 0.08, ectopicCount: 2 },
    {
      kind: "rhythm_strip",
      rhythm: "asystole",
      rateBpm: 0,
      durationSec: 6,
      pacer: { mode: "ventricular", setRateBpm: 60, spikeTimesSec: [1, 2, 3, 4, 5], capturedSpikeTimesSec: [1, 2, 3, 4, 5], finding: "capture" },
    },
    {
      kind: "rhythm_strip",
      rhythm: "asystole",
      rateBpm: 0,
      durationSec: 6,
      pacer: { mode: "ventricular", setRateBpm: 60, spikeTimesSec: [1, 2, 3, 4, 5], capturedSpikeTimesSec: [1, 3, 5], finding: "failure_to_capture" },
    },
    {
      kind: "rhythm_strip",
      rhythm: "asystole",
      rateBpm: 0,
      durationSec: 6,
      pacer: { mode: "ventricular", setRateBpm: 60, spikeTimesSec: [1, 2, 5], capturedSpikeTimesSec: [1, 2, 5], finding: "failure_to_pace" },
    },
    { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, lead: "II", stOffsetMv: 0.2 },
    { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, lead: "II", tWave: "flat_with_u" },
    { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, lead: "II", tWave: "peaked" },
  ],
  invalid: [
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, lead: "V9" }, expectCode: "bad_lead" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, stOffsetMv: -0.3 }, expectCode: "bad_offset" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 90, tWave: "flat_with_u" }, expectCode: "insufficient_space" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 95, tWave: "peaked" }, expectCode: "wave_rate" },
    { spec: { kind: "rhythm_strip", rhythm: "nope", rateBpm: 75 }, expectCode: "bad_rhythm_class" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 9999 }, expectCode: "rate_out_of_range" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus" }, expectCode: "rate_required" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, durationSec: 99 }, expectCode: "duration_out_of_range" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, seed: 1.5 }, expectCode: "seed_out_of_range_not_integer" },
    { spec: { kind: "rhythm_strip", rhythm: "aflutter", rateBpm: 75, conductionRatio: 0 }, expectCode: "conduction_ratio_out_of_range" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, prSec: 9 }, expectCode: "pr_out_of_range" },
    { spec: { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 75, ectopicCount: 4 }, expectCode: "ectopic_count_out_of_range" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, ectopicCount: 1 }, expectCode: "ectopic_count_requires_pvc" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, calibrationPulse: "yes" }, expectCode: "calibration_not_boolean" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, caption: { en: "" } }, expectCode: "caption_en_required" },
    { spec: { kind: "rhythm_strip", rhythm: "sinus", rateBpm: 75, caption: { en: "ok", zh: "" } }, expectCode: "caption_zh_empty" },
    {
      spec: {
        kind: "rhythm_strip",
        rhythm: "asystole",
        rateBpm: 0,
        pacer: { mode: "ventricular", setRateBpm: 60, spikeTimesSec: [], capturedSpikeTimesSec: [], finding: "capture" },
      },
      expectCode: "pacer_spikes_required",
    },
    {
      spec: {
        kind: "rhythm_strip",
        rhythm: "sinus",
        rateBpm: 75,
        pacer: { mode: "ventricular", setRateBpm: 60, spikeTimesSec: [1], capturedSpikeTimesSec: [2], finding: "capture" },
      },
      expectCode: "pacer_captured_spike_not_subset",
    },
  ],
};

export const rhythmStripModule: VisualKindModule<RhythmStripVisual> = {
  kind: "rhythm_strip",
  allowedItemTypes: ["multiple_choice", "select_all", "matrix", "ordered_response", "dropdown_cloze"],
  schemaVersionFor: s => hasStripFields(s) ? "2.2" : s.pacer ? "1.7" : "1.2",
  picture: s => s.stOffsetMv === undefined && s.tWave === undefined ? undefined : {
    name: { en: "ECG strip", zh: "心电图" },
    description: describeStrip(s),
  },
  validate: validateRhythmStrip,
  selfCheck: selfCheckRhythmStrip,
  renderSvg: renderRhythmStripSvg,
  fixtures,
};

// `allowedItemTypes` widened 2026-07-01 to add ordered_response/dropdown_cloze,
// matching the existing lab_trend placement-override pattern. Permission only:
// this does not convert any existing item.
registerVisual(rhythmStripModule as VisualKindModule);
