import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";
import * as candidate from "../../src/visuals/kinds/rhythmStrip";
import type { RhythmStripVisual } from "../../src/visuals/kinds/rhythmStrip";

// Execute the retained raw source without changing either renderer. Relative
// imports resolve to the unchanged project primitives/registry, not this folder.
export async function loadRetainedRenderer(path: string): Promise<typeof candidate> {
  const source = await readFile(path, "utf8");
  const relocated = source.replace(/from "(\.\.\/[^\"]+)"/g, (_match, relative: string) => {
    const url = pathToFileURL(resolve("src/visuals/kinds", `${relative}.ts`));
    // Separate registry instance lets the original perform its normal module
    // registration without colliding with the candidate's registered kind.
    if (relative === "../registry") url.search = "?mobitz-retained-original";
    return `from ${JSON.stringify(url.href)}`;
  });
  const js = ts.transpileModule(relocated, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);
}

// Read visible polyline coordinates using the existing calibrated scale.
// Labels, exported beat builders, and SVG hashes cannot satisfy this oracle.
export function traceSamples(svg: string, calibration = true) {
  const points = /<polyline points="([^"]+)"/.exec(svg)?.[1];
  assert.ok(points, "visible trace required");
  return points.split(" ").map((point) => {
    const [x, y] = point.split(",").map(Number);
    return { time: (x - (calibration ? 72 : 18)) / 150, mv: (93 - y) / 60 };
  });
}

export function runMobitzWaveformTests(renderer: typeof candidate) {
  const failures: string[] = [];
  // Deliberately slow atria isolate P morphology from QRS/T tails. These literal
  // event schedules are independent of the implementation's beat builders.
  const cases = [
    { rhythm: "avb_2_mobitz1" as const, p: [0.48, 2.48, 4.48, 6.48, 8.48, 10.48], blocked: [6.48], r: [0.64, 2.70, 4.78, 8.64, 10.70] },
    { rhythm: "avb_2_mobitz2" as const, p: [0.45, 2.45, 4.45, 6.45, 8.45, 10.45], blocked: [4.45, 10.45], r: [0.61, 2.61, 6.61, 8.61] },
  ];
  for (const fixture of cases) {
    const spec: RhythmStripVisual = { kind: "rhythm_strip", rhythm: fixture.rhythm, rateBpm: 20, atrialRateBpm: 30, durationSec: 12, qtSec: 0.7 };
    const samples = traceSamples(renderer.renderRhythmStripSvg(spec));
    const near = (time: number) => samples.reduce((a, b) => Math.abs(a.time - time) < Math.abs(b.time - time) ? a : b);
    for (const p of fixture.p) {
      const peak = near(p);
      const label = `${fixture.rhythm} ${fixture.blocked.includes(p) ? "nonconducted" : "conducted"} P at ${p}s`;
      try {
        // At most 2 ms from a 0.16 mV P apex; coordinate rounding <0.000084 mV.
        // A doubled P or flat trace both fail this narrow amplitude interval.
        assert.ok(peak.mv > 0.157 && peak.mv < 0.163, `${label}: expected one 0.16 mV P, observed ${peak.mv}`);
        for (const offset of [-0.09, 0.09]) {
          assert.ok(Math.abs(near(p + offset).mv - 0.02165) < 0.0025, `${label}: P shoulders must follow the visible rounded hump`);
        }
        for (const offset of [-0.18, 0.18]) {
          if (fixture.blocked.includes(p)) assert.ok(Math.abs(near(p + offset).mv) < 0.001, `${label}: no dropped-event QRS/T`);
        }
        console.log(`PASS ${label}: apex=${peak.mv.toFixed(6)} mV`);
      } catch (error) { failures.push(String(error)); console.error(`FAIL ${String(error)}`); }
    }
    // Actual ventricular count/times must remain separate from atrial events.
    const normalized = { ...spec, seed: 0, calibrationPulse: true, durationSec: 12, pacer: undefined };
    const beats = renderer.buildIntrinsicBeats(normalized, renderer.buildRenderContext(normalized).rng);
    assert.equal(beats.length, fixture.r.length);
    beats.forEach((beat, i) => assert.ok(Math.abs(beat.rSec - fixture.r[i]) < 1e-10));
  }
  assert.equal(failures.length, 0, `${failures.length} visible P waveform checks failed`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const renderer = process.env.MOBITZ_ORIGINAL_SOURCE
    ? await loadRetainedRenderer(process.env.MOBITZ_ORIGINAL_SOURCE) : candidate;
  runMobitzWaveformTests(renderer);
  console.log("Mobitz visible-waveform regression passed");
}
