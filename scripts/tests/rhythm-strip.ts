import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { validateBankObject, validateVisual } from "../../src/schema";
import { rhythmClasses } from "../../src/schema";
import { ECG_SCALE, largeBoxSec, pxPerMv, pxPerSec, secondsToPx, smallBoxSec } from "../../src/visuals/primitives/graphPaper";
import { renderRhythmStripSvg, rhythmStripModule, selfCheckRhythmStrip } from "../../src/visuals/kinds/rhythmStrip";
import type { RhythmClass, RhythmStripVisual } from "../../src/types";
import * as rhythmRenderer from "../../src/visuals/kinds/rhythmStrip";
import { runMobitzWaveformTests } from "./mobitz-waveform";

const assert = (condition: unknown, message: string) => {
  if (!condition) throw new Error(message);
};

const hash = (value: string) => createHash("sha256").update(value).digest("hex");

const questionWithMeta = (meta: Record<string, unknown>) => ({
  id: "q",
  itemType: "multiple_choice",
  category: "Physiological Adaptation",
  topic: "pacemaker",
  difficulty: "medium",
  stem: { en: "e", zh: "z" },
  rationale: { correct: { en: "e", zh: "z" } },
  testTakingStrategy: { en: "e", zh: "z" },
  glossary: [],
  options: [{ id: "A", en: "a", zh: "a" }],
  correct: ["A"],
  meta,
});

const baseSpec: RhythmStripVisual = {
  kind: "rhythm_strip",
  rhythm: "sinus",
  rateBpm: 75,
  durationSec: 6,
  seed: 42,
  prSec: 0.2,
  qrsSec: 0.08,
  qtSec: 0.36,
};

const svg = renderRhythmStripSvg(baseSpec);
const sameSvg = renderRhythmStripSvg(baseSpec);
assert(svg === sameSvg, "same rhythm spec must render byte-identical SVG");
assert(hash(svg) === "ee2da945561e4b8db8c490883db7bd6c9697702dfbea6118d0fcee78b341e02d", "sinus rhythm strip snapshot hash changed");

const expectedLargeBoxPx = ECG_SCALE.largeBoxMm * ECG_SCALE.pxPerMm;
const expectedSmallBoxPx = ECG_SCALE.smallBoxMm * ECG_SCALE.pxPerMm;
assert(secondsToPx(largeBoxSec) === expectedLargeBoxPx, "0.2 seconds must equal one large ECG box");
assert(secondsToPx(smallBoxSec) === expectedSmallBoxPx, "0.04 seconds must equal one small ECG box");
assert(secondsToPx(baseSpec.prSec ?? 0) / pxPerSec === baseSpec.prSec, "PR seconds must round-trip through px scale");
assert(secondsToPx(baseSpec.prSec ?? 0) === expectedLargeBoxPx, "PR 0.20 seconds must render as one large box");

const rateForRhythm = (rhythm: RhythmClass) => {
  if (rhythm === "asystole") return 0;
  if (rhythm === "vfib") return 180;
  if (rhythm === "sinus_brady") return 48;
  if (rhythm === "sinus_tach") return 120;
  if (rhythm === "svt") return 180;
  if (rhythm === "vtach") return 160;
  if (rhythm === "aflutter") return 75;
  if (rhythm.startsWith("avb_")) return rhythm === "avb_3" ? 42 : 70;
  return 80;
};

rhythmClasses.forEach((rhythm) => {
  const rendered = renderRhythmStripSvg({
    kind: "rhythm_strip",
    rhythm,
    rateBpm: rateForRhythm(rhythm),
    durationSec: 6,
    seed: 7,
    atrialRateBpm: rhythm === "aflutter" ? 300 : undefined,
    conductionRatio: rhythm === "aflutter" ? 4 : undefined,
  });
  assert(rendered.includes(`data-rhythm="${rhythm}"`), `${rhythm} SVG should identify its rhythm`);
  assert(rendered.includes("<polyline"), `${rhythm} SVG should include a waveform polyline`);
});

const capturedPacer: RhythmStripVisual = {
  kind: "rhythm_strip",
  rhythm: "asystole",
  rateBpm: 0,
  durationSec: 6,
  pacer: {
    mode: "ventricular",
    setRateBpm: 60,
    spikeTimesSec: [1, 2, 3, 4, 5],
    capturedSpikeTimesSec: [1, 2, 3, 4, 5],
    finding: "capture",
  },
};
const pacerSvg = renderRhythmStripSvg(capturedPacer);
assert(pacerSvg === renderRhythmStripSvg(capturedPacer), "pacer strip must render byte-identical SVG");
assert(!pacerSvg.includes("NaN") && !pacerSvg.includes("undefined"), "pacer strip must not leak invalid coordinates");

const pacerCodes = (spec: RhythmStripVisual) => rhythmStripModule.validate(spec).map((error) => error.code);
assert(
  pacerCodes({
    ...capturedPacer,
    pacer: { ...capturedPacer.pacer!, spikeTimesSec: [], capturedSpikeTimesSec: [] },
  }).includes("pacer_spikes_required"),
  "pacer validation must reject empty spike lists",
);
assert(
  pacerCodes({
    ...capturedPacer,
    pacer: { ...capturedPacer.pacer!, capturedSpikeTimesSec: [1, 2, 9] },
  }).includes("pacer_captured_spike_not_subset"),
  "pacer validation must reject captured spikes outside spikeTimesSec",
);

const justified = (pacerFinding: string) =>
  questionWithMeta({
    visual_justification: "The learner must inspect pacing spike timing and capture on the strip.",
    expected: { pacerFinding },
  });
assert(selfCheckRhythmStrip(capturedPacer, justified("capture")).length === 0, "complete capture must pass selfCheck");
assert(
  selfCheckRhythmStrip(
    {
      ...capturedPacer,
      pacer: { ...capturedPacer.pacer!, capturedSpikeTimesSec: [1, 3, 5] },
    },
    justified("capture"),
  ).some((error) => error.code === "self_check_capture_incomplete"),
  "capture finding must fail when not every spike captures",
);
assert(
  selfCheckRhythmStrip(
    { ...capturedPacer, pacer: { ...capturedPacer.pacer!, finding: "failure_to_capture" } },
    justified("failure_to_capture"),
  ).some((error) => error.code === "self_check_failure_to_capture_absent"),
  "failure-to-capture finding must fail when every spike captures",
);

const failureToPace: RhythmStripVisual = {
  ...capturedPacer,
  pacer: { ...capturedPacer.pacer!, spikeTimesSec: [1, 2, 5], capturedSpikeTimesSec: [1, 2, 5], finding: "failure_to_pace" },
};
assert(selfCheckRhythmStrip(failureToPace, justified("failure_to_pace")).length === 0, "asystole failure-to-pace gap must pass selfCheck");
assert(
  selfCheckRhythmStrip(
    { ...capturedPacer, pacer: { ...capturedPacer.pacer!, finding: "failure_to_pace" } },
    justified("failure_to_pace"),
  ).some((error) => error.code === "self_check_failure_to_pace_absent"),
  "failure-to-pace finding must fail without a programmed-rate spike gap",
);

const failureToSense: RhythmStripVisual = {
  kind: "rhythm_strip",
  rhythm: "sinus",
  rateBpm: 75,
  durationSec: 6,
  seed: 7,
  pacer: {
    mode: "ventricular",
    setRateBpm: 60,
    spikeTimesSec: [1.02, 2.8],
    capturedSpikeTimesSec: [2.8],
    finding: "failure_to_sense",
  },
};
assert(selfCheckRhythmStrip(failureToSense, justified("failure_to_sense")).length === 0, "failure-to-sense spike on T wave must pass selfCheck");
assert(
  selfCheckRhythmStrip(
    { ...failureToSense, pacer: { ...failureToSense.pacer!, spikeTimesSec: [0.2, 1.3], capturedSpikeTimesSec: [] } },
    justified("failure_to_sense"),
  ).some((error) => error.code === "self_check_failure_to_sense_absent"),
  "failure-to-sense finding must fail when no spike lands on an intrinsic QRS/T window",
);
assert(
  selfCheckRhythmStrip(capturedPacer, questionWithMeta({})).some((error) => error.code === "self_check_no_expected_cue"),
  "pacer selfCheck must require meta.expected.pacerFinding",
);
assert(
  selfCheckRhythmStrip(capturedPacer, justified("failure_to_capture")).some((error) => error.code === "self_check_pacer_finding_mismatch"),
  "pacer selfCheck must reject expected finding mismatches",
);
assert(selfCheckRhythmStrip(baseSpec, questionWithMeta({})).length === 0, "non-pacer rhythm strips must no-op in selfCheck");

// PVC timing: each PVC is premature (coupling 60% of R-R), wide, and followed by
// a full compensatory pause; the underlying sinus beats stay narrow.
for (const [rateBpm, ectopicCount] of [[75, 1], [70, 2], [64, 2]] as const) {
  const pvcSpec: RhythmStripVisual = { kind: "rhythm_strip", rhythm: "pvc", rateBpm, durationSec: 6, seed: 1, ectopicCount };
  const normalized = { ...pvcSpec, durationSec: 6, seed: 1, calibrationPulse: true } as Parameters<typeof rhythmRenderer.buildIntrinsicBeats>[0];
  const beats = rhythmRenderer.buildIntrinsicBeats(normalized, rhythmRenderer.buildRenderContext(normalized).rng);
  const rrSec = 60 / rateBpm;
  const pvcs = beats.filter((beat) => beat.wide);
  assert(pvcs.length === ectopicCount, `pvc ${rateBpm} bpm must render ${ectopicCount} PVCs`);
  beats.filter((beat) => !beat.wide).forEach((beat) => assert(beat.qrsSec === 0.08, "underlying sinus beats in a PVC strip must stay narrow"));
  pvcs.forEach((pvc) => {
    const index = beats.indexOf(pvc);
    assert(pvc.qrsSec >= 0.12, "PVC QRS must be wide");
    assert(Math.abs(pvc.rSec - beats[index - 1].rSec - rrSec * 0.6) < 1e-9, "PVC must fire at 60% of the sinus R-R");
    assert(Math.abs(beats[index + 1].rSec - beats[index - 1].rSec - 2 * rrSec) < 1e-9, "PVC must be followed by a full compensatory pause");
  });
  assert(rhythmStripModule.validate(pvcSpec).length === 0, "valid PVC strip must pass the kind validator");
}

// FB01 #247 r2 (R1): count feasibility. 70/6/3 has no non-adjacent placement
// under the end margin; 75/6/3 does (slots 1, 3, 5 -> PVCs at 1.23, 2.83, 4.43 s).
const pvcCodes = (spec: Partial<RhythmStripVisual>) =>
  rhythmStripModule.validate({ kind: "rhythm_strip", rhythm: "pvc", rateBpm: 75, durationSec: 6, ...spec } as RhythmStripVisual).map((error) => error.code);
assert(pvcCodes({ rateBpm: 70, ectopicCount: 3 }).includes("self_check_pvc_count_mismatch"), "70/6/3 must be rejected (no isolated placement)");
assert(pvcCodes({ rateBpm: 75, ectopicCount: 3 }).length === 0, "75/6/3 must render three isolated PVCs");
{
  const n = { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 75, durationSec: 6, seed: 0, calibrationPulse: true, ectopicCount: 3 } as Parameters<typeof rhythmRenderer.buildIntrinsicBeats>[0];
  const pvcTimes = rhythmRenderer.buildIntrinsicBeats(n, rhythmRenderer.buildRenderContext(n).rng).filter((beat) => beat.wide).map((beat) => beat.rSec.toFixed(3));
  assert(JSON.stringify(pvcTimes) === JSON.stringify(["1.230", "2.830", "4.430"]), `75/6/3 PVC times ${pvcTimes}`);
}
// Exhaustive: the count check rejects exactly the specs with no feasible
// non-adjacent placement (supported rates 20-120, durations 3-12 s, counts 1-3).
{
  let falseRejections = 0;
  let falseAccepts = 0;
  for (let rateBpm = 20; rateBpm <= rhythmRenderer.PVC_MAX_RATE_BPM; rateBpm += 1) {
    for (let durationSec = 3; durationSec <= 12; durationSec += 1) {
      const rrSec = 60 / rateBpm;
      const eligible: number[] = [];
      for (let slotSec = 0.75, index = 0; slotSec < durationSec + 0.3; slotSec += rrSec, index += 1) {
        if (index >= 1 && slotSec + rrSec <= durationSec - rhythmRenderer.PVC_END_MARGIN_SEC + rhythmRenderer.PVC_SLOT_EPSILON_SEC) eligible.push(index);
      }
      // Max isolated (non-adjacent) PVCs from consecutive eligible slots.
      const maxIsolated = Math.ceil(eligible.length / 2);
      for (let count = 1; count <= 3; count += 1) {
        const rejected = pvcCodes({ rateBpm, durationSec, ectopicCount: count }).includes("self_check_pvc_count_mismatch");
        if (rejected && count <= maxIsolated) falseRejections += 1;
        if (!rejected && count > maxIsolated) falseAccepts += 1;
      }
    }
  }
  assert(falseRejections === 0 && falseAccepts === 0, `PVC count feasibility: ${falseRejections} false rejections, ${falseAccepts} false accepts`);
}

// FB01 #247 r2 (R2): morphology guards, checked against the drawn polyline.
const polylineMvAt = (svgText: string, timeSec: number) => {
  const leftPadding = 72; // calibration pulse on
  const baselineY = 18 + 150 / 2;
  const points = svgText.match(/<polyline points="([^"]+)"/)![1].split(" ").map((pair) => pair.split(",").map(Number));
  const x = leftPadding + secondsToPx(timeSec);
  const nearest = points.reduce((best, point) => (Math.abs(point[0] - x) < Math.abs(best[0] - x) ? point : best));
  return (baselineY - nearest[1]) / pxPerMv;
};
for (const spec of [
  { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 75, durationSec: 6, seed: 401 },
  { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 70, durationSec: 6, seed: 402, ectopicCount: 2 },
  { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 64, durationSec: 6, seed: 401, prSec: 0.16, qrsSec: 0.08, qtSec: 0.48, ectopicCount: 2 },
  { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 75, durationSec: 6, seed: 1, ectopicCount: 3 },
] as RhythmStripVisual[]) {
  const n = { durationSec: 6, seed: 0, calibrationPulse: true, ...spec } as Parameters<typeof rhythmRenderer.buildIntrinsicBeats>[0];
  const beats = rhythmRenderer.buildIntrinsicBeats(n, rhythmRenderer.buildRenderContext(n).rng);
  const drawn = renderRhythmStripSvg(spec);
  beats.forEach((beat, index) => {
    if (!beat.wide) return;
    const label = `${spec.rateBpm} bpm PVC at ${beat.rSec.toFixed(2)} s`;
    assert(polylineMvAt(drawn, beat.rSec) > 0.8, `${label}: drawn R must be tall and positive`);
    assert(polylineMvAt(drawn, beat.tSec!) < -0.1, `${label}: drawn T must be negative (discordant)`);
    // No P wave before the PVC: from the preceding sinus T peak to the PVC's
    // QRS onset the drawn trace only falls (no new bump of 0.03 mV or more).
    const windowStart = beats[index - 1].tSec!;
    const windowEnd = beat.rSec - beat.qrsSec * 0.75;
    let low = Number.POSITIVE_INFINITY;
    let maxRise = 0;
    for (let t = windowStart; t <= windowEnd; t += 0.004) {
      const mv = polylineMvAt(drawn, t);
      low = Math.min(low, mv);
      maxRise = Math.max(maxRise, mv - low);
    }
    assert(maxRise < 0.03, `${label}: no P wave drawn before the PVC (rise ${maxRise.toFixed(3)} mV)`);
    const next = beats[index + 1];
    assert(polylineMvAt(drawn, next.pSec!) > 0.08, `${label}: next sinus P wave must stay visible`);
    assert(polylineMvAt(drawn, beats[index - 1].tSec!) > 0.15, `${label}: preceding sinus T must stay upright`);
  });
}
assert(pvcCodes({ rateBpm: 300, durationSec: 3, ectopicCount: 1 }).includes("pvc_rate_unsupported"), "300 bpm PVC strip must be rejected");
assert(pvcCodes({ rateBpm: 168, ectopicCount: 1 }).includes("pvc_rate_unsupported"), "168 bpm PVC strip must be rejected");
assert(pvcCodes({ rateBpm: 75, qrsSec: 0.24 }).includes("pvc_sinus_qrs_not_narrow"), "wide sinus QRS override must be rejected on a PVC strip");
assert(pvcCodes({ rateBpm: 20, durationSec: 3, ectopicCount: 1 }).includes("self_check_pvc_count_mismatch"), "20 bpm, 3 s cannot show one PVC");
// FB01 #247 r3 (R1): exact decimal end-margin boundaries are feasible; just below them is not.
assert(pvcCodes({ rateBpm: 100, durationSec: 3.35, ectopicCount: 2 }).length === 0, "100 bpm, 3.35 s, 2 PVCs sits exactly on the end margin and must pass");
assert(pvcCodes({ rateBpm: 100, durationSec: 4.55, ectopicCount: 3 }).length === 0, "100 bpm, 4.55 s, 3 PVCs sits exactly on the end margin and must pass");
assert(pvcCodes({ rateBpm: 100, durationSec: 3.34, ectopicCount: 2 }).includes("self_check_pvc_count_mismatch"), "100 bpm, 3.34 s, 2 PVCs is just short and must be rejected");
assert(pvcCodes({ rateBpm: 100, durationSec: 4.54, ectopicCount: 3 }).includes("self_check_pvc_count_mismatch"), "100 bpm, 4.54 s, 3 PVCs is just short and must be rejected");
// Centisecond sweep: the count check matches feasibility computed in exact
// integer milliseconds (no floating-point drift), supported rates, 3.00-8.00 s.
{
  let mismatches = 0;
  for (let rateBpm = 20; rateBpm <= rhythmRenderer.PVC_MAX_RATE_BPM; rateBpm += 5) {
    for (let cs = 300; cs <= 800; cs += 1) {
      const durationSec = cs / 100;
      // Slots at 750 ms + k * R-R; R-R in ms is exact only when 60000 / rate is an integer.
      if (60000 % rateBpm !== 0) continue;
      const rrMs = 60000 / rateBpm;
      let eligibleCount = 0;
      for (let slotMs = 750, index = 0; slotMs < cs * 10 + 300; slotMs += rrMs, index += 1) {
        if (index >= 1 && slotMs + rrMs <= cs * 10 - 200) eligibleCount += 1;
      }
      const maxIsolated = Math.ceil(eligibleCount / 2);
      for (let count = 1; count <= 3; count += 1) {
        const rejected = pvcCodes({ rateBpm, durationSec, ectopicCount: count }).includes("self_check_pvc_count_mismatch");
        if (rejected !== count > maxIsolated) mismatches += 1;
      }
    }
  }
  assert(mismatches === 0, `PVC centisecond feasibility: ${mismatches} mismatches`);
}
// FB01 #247 r3 (R2): at long QT the preceding sinus T center falls on or after the
// PVC R; the amplitude there is the PVC upstroke, so the spec must be rejected.
for (const qtSec of [0.52, 0.7]) {
  const spec = { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 120, durationSec: 6, ectopicCount: 1, qtSec } as RhythmStripVisual;
  assert(rhythmStripModule.validate(spec).some((error) => error.code === "pvc_on_preceding_t"), `120 bpm, QT ${qtSec} s must be rejected as pvc_on_preceding_t`);
  const n = { seed: 0, calibrationPulse: true, ...spec } as Parameters<typeof rhythmRenderer.buildIntrinsicBeats>[0];
  const beats = rhythmRenderer.buildIntrinsicBeats(n, rhythmRenderer.buildRenderContext(n).rng);
  const pvcIndex = beats.findIndex((beat) => beat.wide);
  assert(beats[pvcIndex - 1].tSec! >= beats[pvcIndex].rSec - beats[pvcIndex].qrsSec / 2, `QT ${qtSec}: the modeled preceding T sits inside the PVC QRS`);
}
// Every accepted rate/QT combination keeps the preceding T before the PVC QRS
// and visibly upright in the drawn polyline.
{
  let checked = 0;
  for (let rateBpm = 40; rateBpm <= rhythmRenderer.PVC_MAX_RATE_BPM; rateBpm += 5) {
    for (let qtMs = 300; qtMs <= 700; qtMs += 20) {
      const spec = { kind: "rhythm_strip", rhythm: "pvc", rateBpm, durationSec: 6, ectopicCount: 1, qtSec: qtMs / 1000 } as RhythmStripVisual;
      if (rhythmStripModule.validate(spec).length > 0) continue;
      const n = { seed: 0, calibrationPulse: true, ...spec } as Parameters<typeof rhythmRenderer.buildIntrinsicBeats>[0];
      const beats = rhythmRenderer.buildIntrinsicBeats(n, rhythmRenderer.buildRenderContext(n).rng);
      const drawn = renderRhythmStripSvg(spec);
      beats.forEach((beat, index) => {
        if (!beat.wide) return;
        const before = beats[index - 1];
        assert(before.tSec! < beat.rSec - beat.qrsSec / 2, `${rateBpm} bpm QT ${qtMs} ms: preceding T must precede the PVC QRS`);
        assert(polylineMvAt(drawn, before.tSec!) > 0.15, `${rateBpm} bpm QT ${qtMs} ms: drawn preceding T must stay upright`);
        checked += 1;
      });
    }
  }
  assert(checked > 0, "long-QT sweep checked no accepted strips");
}
// The sampled waveform checks themselves (used under the explicit ceiling).
{
  const above = { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 168, durationSec: 6, seed: 0 } as RhythmStripVisual;
  const codes = rhythmRenderer.pvcIntrinsicErrors(above).map((error) => error.code);
  assert(codes.includes("pvc_discordant_t_lost") && codes.includes("pvc_next_p_obscured"), `168 bpm sampled checks: ${codes}`);
  assert(rhythmRenderer.pvcIntrinsicErrors({ ...above, rateBpm: 300, durationSec: 3 }).some((error) => error.code === "pvc_discordant_t_lost"), "300 bpm sampled T check");
}

// FB01 #247 r2 (R3): every carrier runs the kind validator, so impossible
// intrinsic PVC specs fail as a question visual, a rationale visual and a
// case/stage exhibit, and a PVC strip cannot carry a pacer.
{
  const impossible = { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 70, durationSec: 6, ectopicCount: 3 };
  const withPacer = {
    kind: "rhythm_strip",
    rhythm: "pvc",
    rateBpm: 75,
    durationSec: 6,
    pacer: { mode: "ventricular", setRateBpm: 60, spikeTimesSec: [1], capturedSpikeTimesSec: [1], finding: "capture" },
  };
  // Bank reasons carry the message, not the code.
  const COUNT = "too short for the requested count";
  for (const [carrier, spec, code] of [
    ["question visual", impossible, COUNT],
    ["question visual with pacer", withPacer, "cannot carry a pacer"],
    ["rationale visual", impossible, COUNT],
    ["rationale visual 20 bpm 3 s", { kind: "rhythm_strip", rhythm: "pvc", rateBpm: 20, durationSec: 3 }, COUNT],
    ["case exhibit", impossible, COUNT],
    ["stage exhibit", impossible, COUNT],
  ] as const) {
    const reasons: string[] = [];
    validateVisual(spec, carrier, reasons, carrier.startsWith("question") ? { itemType: "multiple_choice", schemaVersion: "2.0", question: questionWithMeta({}) as never } : {});
    assert(reasons.some((reason) => reason.includes(code)), `${carrier} must reject with ${code}: ${reasons.join("; ")}`);
  }
  const bankFiles = ["hard-cases-canonical.json", "visual-canonical.json"];
  const banks = Object.fromEntries(bankFiles.map((file) => [file, JSON.parse(readFileSync(`banks/${file}`, "utf8"))]));
  const hard = structuredClone(banks["hard-cases-canonical.json"]);
  const caseQ = hard.questions.find((q: { caseStudy?: { exhibits?: unknown[]; stages?: unknown[] } }) => q.caseStudy?.exhibits?.length && q.caseStudy?.stages?.length);
  caseQ.caseStudy.exhibits[0].visual = impossible;
  caseQ.caseStudy.stages[0].exhibits[0].visual = impossible;
  const visualBank = structuredClone(banks["visual-canonical.json"]);
  visualBank.questions[0].rationale.visuals = [impossible];
  const caseReasons = validateBankObject(hard).ok ? [] : (validateBankObject(hard) as { reasons: string[] }).reasons;
  const rationaleReasons = validateBankObject(visualBank).ok ? [] : (validateBankObject(visualBank) as { reasons: string[] }).reasons;
  assert(caseReasons.join("\n").includes(`caseStudy.exhibits[0].visual.ectopicCount renders`) && caseReasons.join("\n").includes(`caseStudy.stages[0].exhibits[0].visual.ectopicCount renders`), `case + stage exhibits must both reject: ${caseReasons.slice(0, 4).join("; ")}`);
  assert(rationaleReasons.some((reason) => reason.includes("rationale.visuals[0]") && reason.includes(COUNT)), `bank rationale visual must reject: ${rationaleReasons.slice(0, 4).join("; ")}`);
}

runMobitzWaveformTests(rhythmRenderer);
console.log("rhythm-strip tests passed");
