import { escapeXml } from "../primitives/escapeXml";
import type { RenderOptions, VisualError, VisualKindModule } from "../registry";

type Clamp = "open" | "closed";

// Secondary mode on ONE height-dependent pump channel. A one-way valve
// upstream of the upper Y-site allows automatic return to primary flow.
// This geometry and height rule do not describe cassette-regulated selection
// or infusions on separate channels. The drawing is not a height prescription.
type Piggyback = {
  kind: "equipment_setup";
  equipment: "iv_piggyback";
  connection: "upper_y_below_check_valve";
  secondaryHeight: "higher" | "lower" | "level";
  primaryClamp: Clamp;
  secondaryClamp: Clamp;
};

export type EquipmentSetup = Piggyback;

const sample: Piggyback = {
  kind: "equipment_setup", equipment: "iv_piggyback", connection: "upper_y_below_check_valve",
  secondaryHeight: "lower", primaryClamp: "open", secondaryClamp: "open",
};
export const setups: EquipmentSetup[] = [sample, { ...sample, secondaryHeight: "higher" }];

function validate(spec: EquipmentSetup): VisualError[] {
  if (spec?.kind !== "equipment_setup" || spec.equipment !== "iv_piggyback") {
    return [{ path: "equipment", code: "bad_equipment", message: "expected an IV piggyback setup" }];
  }
  const errors: VisualError[] = [];
  if (spec.connection !== "upper_y_below_check_valve") {
    errors.push({ path: "connection", code: "bad_connection", message: "unsupported tubing layout" });
  }
  // A setup the learner might need to change must still be drawable.
  if (!["higher", "lower", "level"].includes(spec.secondaryHeight)) {
    errors.push({ path: "secondaryHeight", code: "bad_height", message: "unknown relative height" });
  }
  for (const path of ["primaryClamp", "secondaryClamp"] as const) {
    if (spec[path] !== "open" && spec[path] !== "closed") {
      errors.push({ path, code: "bad_clamp", message: "expected open or closed" });
    }
  }
  return errors;
}

export function describeSetup(s: EquipmentSetup) {
  const height = {
    higher: ["higher than", "高于左侧主袋"], lower: ["lower than", "低于左侧主袋"], level: ["level with", "与左侧主袋等高"],
  }[s.secondaryHeight];
  const state = (c: Clamp) => c === "open" ? "打开" : "关闭";
  return {
    en: `The secondary bag on the right hangs ${height[0]} the primary bag on the left. Both have fluid and a drip chamber. The secondary roller clamp is ${s.secondaryClamp}. The line joins the primary line at the upper Y-site below its back-check valve. One line runs through the pump and the ${s.primaryClamp} primary roller clamp toward the patient.`,
    zh: `右侧副袋${height[1]}。两袋内均有液体，各有一个滴斗。副管滚轮夹${state(s.secondaryClamp)}。副管在主管止回阀下方的上端 Y 型接口接入。汇合后的管路通过输液泵和${state(s.primaryClamp)}的主管滚轮夹，通向患者。`,
  };
}

const ink = "#193b50";
const edge = "#456579";

function tube(d: string) {
  return `<g fill="none" stroke-linecap="round">
    <path d="${d}" stroke="white" stroke-width="13"/>
    <path d="${d}" stroke="${edge}" stroke-width="9"/>
    <path d="${d}" stroke="#acdef2" stroke-width="5"/>
  </g>`;
}

// Side view. At the wide end the roller clears the lumen. Moving down
// the inclined track pinches the tube against the left wall.
function roller(x: number, y: number, state: Clamp) {
  const open = state === "open";
  return `<g transform="translate(${x} ${y})" stroke-width="2">
    <path d="M-10 -28H33L19 28H-10Z" fill="#f9d195" stroke="#7f501b" stroke-linejoin="round"/>
    <path d="M0 -28V28" stroke="${edge}" stroke-width="9"/>
    <path d="M0 -28V28" stroke="#c5f2ff" stroke-width="5"/>
    <path d="M18 -16L9 16" stroke="#87552a" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(${open ? "18 -16" : "9 16"})">
      <circle r="10" fill="#fff3d8" stroke="#7b480f"/>
      <circle r="7.5" fill="#e99831" stroke="#955516" stroke-dasharray="2 2"/>
      <circle r="3" fill="#714422" stroke="none"/>
    </g>
  </g>`;
}

function bag(x: number, top: number, primary: boolean, bilingual: boolean) {
  const half = primary ? 73 : 65;
  const h = primary ? 134 : 108;
  const liquid = 39;
  const label = primary ? "Primary" : "Secondary";
  const zh = primary ? "主袋" : "副袋";
  return `<g transform="translate(${x} ${top})">
    <path d="M0 ${13 - top}V9q0 9 -7 7" fill="none" stroke="#617889" stroke-width="5" stroke-linecap="round"/>
    <path d="M-18 16Q-13 0 0 0T18 16L${half - 8} 24Q${half} 26 ${half} 38V${h - 16}Q${half} ${h} ${half - 16} ${h}H${16 - half}Q-${half} ${h} -${half} ${h - 16}V38Q-${half} 26 ${8 - half} 24Z" fill="#e0f0f6" stroke="${edge}" stroke-width="2.6"/>
    <circle cy="11" r="5" fill="#fff" stroke="${edge}" stroke-width="2"/>
    <path d="M-${half - 6} ${liquid}H${half - 6}V${h - 15}q0 9 -10 9H${16 - half}q-10 0 -10 -9Z" fill="#92d8f2"/>
    <path d="M-${half - 6} ${liquid}H${half - 6}" stroke="#167699" stroke-width="3"/>
    <path d="M${12 - half} 34V${h - 18}" stroke="white" stroke-width="5" opacity=".6" stroke-linecap="round"/>
    <g transform="translate(0 ${primary ? 83 : 71})" text-anchor="middle" font-weight="700">
      <rect x="-54" y="-21" width="108" height="42" rx="4" fill="#fff"/>
      <text y="${bilingual ? -2 : 6}" font-size="18">${label}</text>
      ${bilingual ? `<text y="16" font-size="16" lang="zh-Hans">${zh}</text>` : ""}
    </g>
    <g transform="translate(0 ${h})" stroke="${edge}" stroke-width="2">
      <path d="M-36 0h13v13h-13Z" fill="#f6fbfe"/><path d="M-38 12h17" stroke-width="5"/>
      <path d="M-7 0H7V13H-7Z" fill="#c9e2ef"/>
      <rect x="-12" y="13" width="24" height="42" rx="8" fill="white"/>
      <path d="M-10 28H10V46q0 7 -7 7H-3q-7 0 -7 -7Z" fill="#7dcbe9" stroke="none"/>
      <path d="M-10 28H10" stroke="#137ea1"/>
      <path d="M-4 14V21H4V14" fill="#c9e2ef"/>
      <rect x="-14" y="10" width="28" height="6" rx="2" fill="#abc7d9"/>
    </g>
  </g>`;
}

function renderSvg(s: EquipmentSetup, { bilingual = true }: RenderOptions & { bilingual?: boolean } = {}) {
  const primaryTop = s.secondaryHeight === "higher" ? 164 : 30;
  const secondaryTop = s.secondaryHeight === "lower" ? 164 : 30;
  const description = describeSetup(s);
  const caption = (x: number, y: number, en: string, zh: string, size = 16) =>
    `<g transform="translate(${x} ${y})" text-anchor="middle" font-size="${size}" font-weight="600">
      <text y="${bilingual ? -3 : 5}">${en}</text>
      ${bilingual ? `<text y="16" lang="zh-Hans">${zh}</text>` : ""}
    </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 666" data-kind="equipment_setup" role="img" aria-label="${escapeXml(description.en + (bilingual ? " " + description.zh : ""))}" fill="${ink}" font-family="system-ui, sans-serif">
    <path d="M218 14V666M88 14H344" fill="none" stroke="#8ba2b0" stroke-width="12" stroke-linecap="round"/>
    <path d="M216 16V666M88 12H344" fill="none" stroke="#d9e4eb" stroke-width="5" stroke-linecap="round"/>
    ${tube(`M114 ${primaryTop + 189}V653`)}
    <path d="M104 650h20l-10 14Z"/>
    ${caption(55, 640, "To patient", "通向患者")}
    ${tube(`M300 ${secondaryTop + 158}V406C300 450 189 408 132 449`)}
    ${bag(114, primaryTop, true, bilingual)}
    ${bag(300, secondaryTop, false, bilingual)}
    ${roller(300, 380, s.secondaryClamp)}
    ${roller(114, 610, s.primaryClamp)}
    <g stroke="${edge}" stroke-width="2.5" fill="#d1edf6">
      <path d="M107 401L100 408V419L107 425H121L128 419V408L121 401Z"/>
      <path d="M100 411H128M109 416H119" stroke-width="4"/>
      <path d="M107 442H121V448L138 435L148 448L121 469V476H107Z"/>
      <path d="M114 442V476M114 464L143 442" fill="none" stroke="#93cde6" stroke-width="6"/>
      <path d="M136 434L149 450" stroke-width="6"/>
    </g>
    <path d="M94 413H100M136 458l15 11h87M329 380H351M144 610H235" stroke="#688599" stroke-width="1.8" fill="none"/>
    ${caption(49, 413, "Check valve", "止回阀", 14)}
    ${caption(303, 469, "Upper Y-site", "上端 Y 型接口")}
    ${caption(389, 380, "Clamp", "滚轮夹")}
    ${caption(273, 610, "Clamp", "滚轮夹")}
    <g stroke="${edge}" stroke-width="2.5">
      <rect x="75" y="489" width="178" height="79" rx="12" fill="#c9dce8"/>
      <rect x="80" y="485" width="168" height="78" rx="10" fill="#f6f9fb"/>
      <rect x="99" y="485" width="30" height="78" rx="5" fill="#8eabba"/>
      <path d="M114 486V562" stroke="#2e586d" stroke-width="9"/>
      <path d="M114 486V562" stroke="#a9e6fa" stroke-width="5"/>
      <rect x="141" y="493" width="96" height="45" rx="5" fill="#103e50"/>
    </g>
    <g fill="#edffff">${caption(189, 515, "Pump", "输液泵")}</g>
    <path d="M149 550h11m11 0h11m11 0h11" stroke="#678399" stroke-width="7" stroke-linecap="round"/>
    <circle cx="225" cy="550" r="6" fill="#147663"/>
  </svg>`;
}

export const equipmentSetup = {
  kind: "equipment_setup",
  validate,
  renderSvg,
  fixtures: {
    valid: [...setups, { ...sample, secondaryHeight: "level", primaryClamp: "closed", secondaryClamp: "closed" }],
    invalid: [
      { spec: { ...sample, equipment: "other" }, expectCode: "bad_equipment" },
      { spec: { ...sample, connection: "downstream" }, expectCode: "bad_connection" },
      { spec: { ...sample, secondaryHeight: "unknown" }, expectCode: "bad_height" },
      { spec: { ...sample, primaryClamp: "loose" }, expectCode: "bad_clamp" },
      { spec: { ...sample, secondaryClamp: false }, expectCode: "bad_clamp" },
    ],
  },
} satisfies VisualKindModule<EquipmentSetup>;
