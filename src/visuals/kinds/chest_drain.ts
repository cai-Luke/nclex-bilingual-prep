import { escapeXml } from "../primitives/escapeXml";
import { fmt } from "../primitives/graphPaper";
import { registerVisual, type RenderOptions, type VisualError, type VisualKindModule } from "../registry";
import { checkCaption, checkPicture, type Caption } from "../primitives/picture";

const behaviors = ["still", "tidaling", "intermittent_bubbling", "continuous_bubbling"] as const;
type Behavior = (typeof behaviors)[number];

export type ChestDrain = Caption & {
  kind: "chest_drain";
  drainageMl: number;
  waterSealCm: number;
  suctionControlCm: number;
  suctionOn: boolean;
  waterSealBehavior: Behavior;
};

export const drains: ChestDrain[] = behaviors.map(waterSealBehavior => ({
  kind: "chest_drain", drainageMl: 200, waterSealCm: 2, suctionControlCm: 20, suctionOn: false, waterSealBehavior,
}));

function validate(spec: ChestDrain): VisualError[] {
  if (spec?.kind !== "chest_drain") return [{ path: "kind", code: "bad_kind", message: "expected chest_drain" }];
  const errors = checkCaption(spec);
  // These limits are the drawable scales, not treatment recommendations.
  for (const [path, low, high] of [["drainageMl", 0, 500], ["waterSealCm", 1, 3], ["suctionControlCm", 5, 25]] as const) {
    const value = spec[path];
    if (!Number.isInteger(value) || value < low || value > high || (path === "drainageMl" && value % 50 !== 0)) {
      errors.push({ path, code: "off_scale", message: `use marked values from ${low} to ${high} in steps of ${path === "drainageMl" ? 50 : 1}` });
    }
  }
  if (typeof spec.suctionOn !== "boolean") {
    errors.push({ path: "suctionOn", code: "bad_suction", message: "must be a boolean" });
  }
  if (!behaviors.includes(spec.waterSealBehavior)) {
    errors.push({ path: "waterSealBehavior", code: "bad_behavior", message: "unsupported water seal behavior" });
  } else if (spec.suctionOn && spec.waterSealBehavior === "tidaling") {
    errors.push({ path: "suctionOn", code: "unsupported_view", message: "observe the column off suction in this model" });
  }
  return errors;
}

const observations: Record<Behavior, [string, string]> = {
  still: ["The water stays level with no bubbles.", "水面不动，没有气泡。"],
  tidaling: ["The water in the narrow tube rises and falls every four seconds. No bubbles appear.", "细管内的水柱每四秒起伏一次，没有气泡。"],
  intermittent_bubbling: ["The narrow tube clears down to its tip. Groups of bubbles rise, with clear gaps as water returns to the tube.", "细管内的水柱降至管口，一串串气泡上升。间歇期看不到气泡，水又回到细管内。"],
  continuous_bubbling: ["The narrow tube is clear to its tip. Bubbles rise one after another without a break.", "细管内的水柱降至管口，气泡接连不断地上升。"],
};

export function describeDrain(s: ChestDrain) {
  const [en, zh] = observations[s.waterSealBehavior];
  return {
    en: `The suction control holds ${s.suctionControlCm} cm of water. ${s.suctionOn ? "Suction is on and small bubbles rise." : "Suction is off and there are no bubbles."} The water seal holds ${s.waterSealCm} cm of water. ${en} The collection chamber holds ${s.drainageMl} mL of red fluid.`,
    zh: `负压调节室水位为 ${s.suctionControlCm} 厘米，${s.suctionOn ? "已接负压，有小气泡上升" : "未接负压，没有气泡"}。水封室注水至 ${s.waterSealCm} 厘米。${zh}集液室有 ${s.drainageMl} 毫升红色液体。`,
  };
}

const ink = "#18394d";
const zero = 146;
const cycle = 4;

// Each bubble has its own rise and fade. A shorter repeat interval fills
// the gap between bursts. The stills sample the very same trajectories.
function bubbles(surface: number, intermittent: boolean, time?: number, suction = false) {
  const period = intermittent ? cycle : 1.6;
  const rise = 1.2;
  return [0, 1, 2, 3].map(i => {
    const delay = 0.4 * (i + 1);
    const phase = (((time ?? 0) + period - delay) % period) / rise;
    const opacity = Math.max(0, Math.min(1, phase * 6, (1 - phase) * 6));
    if (time !== undefined && !opacity) return "";
    const targetX = [53, 70, 55, 67][i];
    const x = 46 + (targetX - 46) * Math.min(1, phase);
    const r = (i % 2 ? 5 : 6.5) * (suction ? 0.7 : 1);
    const from = zero - 3;
    const to = surface + r;
    const timing = `begin="-${fmt(period - delay)}s" dur="${fmt(period)}s" repeatCount="indefinite"`;
    const end = rise / period;
    return `<circle cx="${fmt(x)}" cy="${fmt(from + (to - from) * Math.min(1, phase))}" r="${fmt(r)}" fill="#f5feff" stroke="#125579" stroke-width="1.6" opacity="${fmt(opacity)}">
      ${time === undefined ? `<animate attributeName="cx" values="46;${targetX};${targetX}" keyTimes="0;${fmt(end)};1" ${timing}/>
      <animate attributeName="cy" values="${from};${fmt(to)};${fmt(to)}" keyTimes="0;${fmt(end)};1" ${timing}/>
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;${(end / 6).toFixed(3)};${(end * 5 / 6).toFixed(3)};${fmt(end)};1" ${timing}/>` : ""}
    </circle>`;
  }).join("");
}

function water(x: number, width: number, y: number, excursion: number, time?: number) {
  // Sample the same cubic easing as the SVG, including a mid-breath pause.
  const phase = 1 - Math.abs(2 * ((time ?? 0) % cycle) / cycle - 1);
  const position = y + excursion * phase * phase * (3 - 2 * phase);
  const motion = excursion && time === undefined
    ? `<animateTransform attributeName="transform" type="translate" dur="${cycle}s" repeatCount="indefinite" values="0 ${fmt(y)};0 ${fmt(y + excursion)};0 ${fmt(y)}" calcMode="spline" keyTimes="0;0.5;1" keySplines=".333333 0 .666667 1;.333333 0 .666667 1"/>`
    : "";
  return `<g transform="translate(0 ${fmt(position)})">${motion}
    <rect x="${x}" width="${width}" height="162" fill="#6cc7f5"/>
    <path d="M${x} 0h${width}" stroke="#085f9a" stroke-width="3"/>
  </g>`;
}

const sealStep = 29;

// Air displaces water down to the submerged opening before escaping.
// See RN.org, Chest Drainage Systems, figure 17. For bursts, clear by
// 0.4 s (first bubble) and refill only after the final release at 1.6 s.
function inlet(y: number, behavior: Behavior, time?: number) {
  if (behavior === "continuous_bubbling") return "";
  if (behavior !== "intermittent_bubbling") {
    return water(15, 22, y, behavior === "tidaling" ? -sealStep : 0, time);
  }
  const t = (time ?? 0) % cycle;
  const fraction = Math.max(0, Math.min(1, t / 0.4, (2.8 - t) / 1.2));
  const top = y + fraction * (zero - y);
  const motion = time === undefined
    ? `<animateTransform attributeName="transform" type="translate" dur="${cycle}s" repeatCount="indefinite" values="0 ${fmt(y)};0 ${zero};0 ${zero};0 ${fmt(y)};0 ${fmt(y)}" keyTimes="0;0.1;0.4;0.7;1"/>`
    : "";
  return `<g transform="translate(0 ${fmt(top)})">${motion}
    <rect x="15" width="22" height="162" fill="#6cc7f5"/>
    <path d="M15 0h22" stroke="#085f9a" stroke-width="3"/>
  </g>`;
}

function waterSeal(spec: ChestDrain, time?: number) {
  const y = zero - spec.waterSealCm * sealStep;
  const swing = spec.waterSealBehavior === "tidaling" ? sealStep : 0;
  const intermittent = spec.waterSealBehavior === "intermittent_bubbling";
  // The narrow column swings against a much wider reservoir. Zero on the
  // depth scale is the submerged end of the tube, not the chamber floor.
  return `${water(0, 132, y, swing / 5, time)}
    <path d="M15 0h22V146H15Z" fill="#eef8fc"/>
    ${inlet(y, spec.waterSealBehavior, time)}
    <path d="M15 0V146M37 0V146" stroke="#395c74" stroke-width="3"/>
    <path d="M20 0V144" stroke="white" stroke-width="3" opacity=".75"/>
    ${intermittent || spec.waterSealBehavior === "continuous_bubbling" ? bubbles(y, intermittent, time) : ""}`;
}

function scale(unit: string, base: number, step: number, increment: number, count: number) {
  const marks = Array.from({ length: count + 1 }, (_, i) => {
    const y = base - step * i;
    return `<path d="M85 ${fmt(y)}h13${i ? `M91 ${fmt(y + step / 2)}h7` : ""}" stroke="${ink}" stroke-width="1.6"/>
      <text x="114" y="${fmt(y + 5)}">${i * increment}</text>`;
  }).join("");
  return `<g font-weight="600" font-size="15" fill="${ink}" text-anchor="middle">
    <rect x="98" width="34" height="162" fill="white" opacity=".87"/>
    <text x="114" y="15" font-size="14">${unit}</text>${marks}
  </g>`;
}

function suctionControl(s: ChestDrain, time?: number) {
  const y = zero - s.suctionControlCm * 4.6;
  return `<rect y="${fmt(y)}" width="132" height="162" fill="#61cfc8"/>
    <path d="M0 ${fmt(y)}h132" stroke="#087a7c" stroke-width="3"/>
    <path d="M20 146V0H37V146" fill="${s.suctionOn ? "#f8fdff" : "none"}" stroke="#426174" stroke-width="2.8"/>
    <path d="M25 0V144" stroke="white" stroke-width="3" opacity=".75"/>
    ${s.suctionOn ? bubbles(y, false, time, true) : ""}
    ${scale("cm", zero, 23, 5, 5)}`;
}

function collection(ml: number) {
  const y = 154 - ml * 0.25;
  return `<path d="M23 0v22h18V0" fill="#c1dce9" stroke="#456178" stroke-width="2.5"/>
    ${ml ? `<rect y="${fmt(y)}" width="132" height="${fmt(154 - y)}" fill="#bf4c54"/>
    <path d="M0 ${fmt(y)}h132" stroke="#812737" stroke-width="3"/>` : ""}
    ${scale("mL", 154, 25, 100, 5)}`;
}

function renderSvg(s: ChestDrain, { bilingual = false, stillAtSec }: RenderOptions = {}) {
  const description = describeDrain(s);
  const chamber = (x: number, title: string, zh: string, interior: string) =>
    `<g transform="translate(${x} 51)">
      <rect width="136" height="210" rx="9" fill="#eff8fc" stroke="#57788d" stroke-width="2"/>
      <g fill="${ink}" text-anchor="middle" font-weight="650">
        <text x="68" y="${bilingual ? 18 : 28}" font-size="16">${title}</text>
        ${bilingual ? `<text x="68" y="37" font-size="15" lang="zh-Hans">${zh}</text>` : ""}
      </g>
      <svg x="2" y="44" width="132" height="164" overflow="hidden">
        <rect width="132" height="164" fill="#fff"/>
        ${interior}
        <path d="M5 4v150" stroke="white" stroke-width="5" opacity=".48"/>
        <path d="M0 1h132" stroke="#a1bed0" stroke-width="2"/>
      </svg>
    </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 456 292" data-kind="chest_drain" role="img" lang="en" aria-label="${escapeXml(description.en)}" font-family="system-ui, sans-serif">
    <g stroke="#38576d" stroke-linejoin="round" fill="#c0d8e6">
      <path d="M159 44V24Q159 10 174 10H282Q297 10 297 24V44H284V27Q284 23 279 23H177Q172 23 172 27V44Z" stroke-width="2.5"/>
      <path d="M38 44V26H60V44M99 44V21H116V44" stroke-width="2.5"/>
      <path d="M34 25h30M97 24h21M97 31h21" stroke-width="4"/>
      <path d="M356 43V31Q356 14 377 14H456${s.suctionOn ? "M107 21Q107 7 86 7H0" : ""}" fill="none" stroke-width="13"/>
      <path d="M356 43V31Q356 14 377 14H456${s.suctionOn ? "M107 21Q107 7 86 7H0" : ""}" fill="none" stroke="#def0f8" stroke-width="8"/>
      <rect x="344" y="29" width="24" height="17" rx="3" stroke-width="2"/>
      <rect x="8" y="41" width="440" height="234" rx="16" stroke-width="3"/>
      <path d="M19 275h418l8 10H11Z" fill="#5b7c90" stroke-width="2"/>
      <path d="M24 46h408" stroke="white" stroke-width="3" opacity=".72"/>
    </g>
    ${chamber(18, "Suction control", "负压调节室", suctionControl(s, stillAtSec))}
    ${chamber(160, "Water seal", "水封室", waterSeal(s, stillAtSec) + scale("cm", zero, sealStep, 1, 4))}
    ${chamber(302, "Collection", "集液室", collection(s.drainageMl))}
  </svg>`;
}

// Crops of the same wells. With suction connected show both series,
// aligned to a shared clock so neither moving chamber is lost on pause.
export function renderStoryboard(s: ChestDrain, bilingual = false) {
  if (s.suctionOn) {
    const row = (title: string, zh: string, top: number, render: (t: number) => string) =>
      `<g transform="translate(0 ${top})">
        <text x="228" y="19" fill="currentColor" font-weight="600" text-anchor="middle" font-size="18">${title}${bilingual ? `<tspan lang="zh-Hans"> ${zh}</tspan>` : ""}</text>
        ${[0, 1, 2, 3, 4].map(t => `<g transform="translate(${6 + 90 * t} 28)">
          <rect width="84" height="134" rx="5" fill="white" stroke="#57788d" stroke-width="2"/>
          <svg x="2" y="2" width="80" height="130" viewBox="0 25 80 130" overflow="hidden">${render(t)}</svg>
        </g>`).join("")}
      </g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 456 368" aria-hidden="true" font-family="system-ui, sans-serif">
      ${row("Suction control", "负压调节室", 0, t => suctionControl(s, t))}
      ${row("Water seal", "水封室", 173, t => waterSeal(s, t))}
      ${[0, 1, 2, 3, 4].map(t => `<text x="${48 + 90 * t}" y="359" text-anchor="middle" fill="currentColor" font-size="18" font-weight="600">${t} s</text>`).join("")}
    </svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 456 166" aria-hidden="true" font-family="system-ui, sans-serif">
    ${[0, 1, 2, 3, 4].map(t => `<g transform="translate(${6 + 90 * t} 1)">
      <rect width="84" height="132" rx="5" fill="#fff" stroke="#57788d" stroke-width="2"/>
      <svg x="2" y="2" width="80" height="128" viewBox="0 26 80 128" overflow="hidden">${waterSeal(s, t)}</svg>
      <text x="42" y="155" text-anchor="middle" fill="currentColor" font-size="18" font-weight="600">${t} s</text>
    </g>`).join("")}
  </svg>`;
}

export const chestDrain = {
  kind: "chest_drain",
  requiredSchemaVersion: "2.2",
  validate,
  selfCheck: ({ waterSealBehavior, suctionOn, drainageMl, waterSealCm, suctionControlCm }, question) =>
    checkPicture(question, { waterSealBehavior, suctionOn, drainageMl, waterSealCm, suctionControlCm }),
  picture: spec => ({
    name: { en: "Chest drain", zh: "胸腔引流装置" },
    description: describeDrain(spec),
    storyboard: bilingual => renderStoryboard(spec, bilingual),
  }),
  renderSvg,
  fixtures: {
    valid: [...drains, { ...drains[0], suctionOn: true }, { ...drains[3], suctionOn: true, drainageMl: 250 }],
    invalid: [
      { spec: { ...drains[0], drainageMl: 251 }, expectCode: "off_scale" },
      { spec: { ...drains[0], drainageMl: -1 }, expectCode: "off_scale" },
      { spec: { ...drains[0], waterSealCm: NaN }, expectCode: "off_scale" },
      { spec: { ...drains[0], suctionControlCm: 40 }, expectCode: "off_scale" },
      { spec: { ...drains[0], suctionOn: "no" }, expectCode: "bad_suction" },
      { spec: { ...drains[0], waterSealBehavior: "unknown" }, expectCode: "bad_behavior" },
      { spec: { ...drains[1], suctionOn: true }, expectCode: "unsupported_view" },
    ],
  },
} satisfies VisualKindModule<ChestDrain>;

registerVisual(chestDrain);
