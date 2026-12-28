import { registerVisual, type RenderOptions, type VisualError, type VisualKindModule } from "../registry";
import { checkCaption, checkPicture, drawing, labels, edge, ink, type Caption } from "../primitives/picture";

export type FundalPosition = Caption & {
  kind: "fundal_position";
  heightCm: number;
  position: "left" | "midline" | "right";
};

export const positions: FundalPosition[] = [
  { kind: "fundal_position", heightCm: 2, position: "right" },
  { kind: "fundal_position", heightCm: 0, position: "midline" },
  { kind: "fundal_position", heightCm: -3, position: "midline" },
  { kind: "fundal_position", heightCm: 1, position: "left" },
];

function validate(s: FundalPosition): VisualError[] {
  if (s?.kind !== "fundal_position") return [{ path: "kind", code: "bad_kind", message: "expected fundal_position" }];
  const errors = checkCaption(s);
  if (!Number.isInteger(s.heightCm) || Math.abs(s.heightCm) > 4) {
    errors.push({ path: "heightCm", code: "off_scale", message: "use a whole cm from −4 to +4" });
  }
  if (!["left", "midline", "right"].includes(s.position)) {
    errors.push({ path: "position", code: "bad_position", message: "expected client left, midline or client right" });
  }
  return errors;
}

function describe(s: FundalPosition) {
  const cm = Math.abs(s.heightCm);
  const height = cm ? `${cm} cm ${s.heightCm > 0 ? "above" : "below"} the umbilicus` : "level with the umbilicus";
  const side = s.position === "midline" ? "on the midline" : `to the client's ${s.position} of the midline`;
  const high = cm ? `在脐${s.heightCm > 0 ? "上" : "下"} ${cm} 厘米处` : "与脐平齐";
  const offset = { midline: "位于腹部正中线上", left: "偏向产妇左侧", right: "偏向产妇右侧" };
  return {
    en: `Front view. The client's right is on the viewer's left. The scale reads zero at the umbilicus. The top of the uterus is ${height}, ${side}.`,
    zh: `腹部正面图。图的左侧是产妇的右侧。厘米尺的零刻度与脐平齐。宫底${high}，${offset[s.position]}。`,
  };
}

// Frontal view. Only the fundal contour is plotted. No texture, volume
// or tone is encoded by the shaded area under the contour.
function renderSvg(s: FundalPosition, { bilingual = false }: RenderOptions = {}) {
  const label = labels(bilingual);
  const midline = 236;
  const umbilicus = 211;
  const step = 25;
  const x = midline + { right: -61, midline: 0, left: 61 }[s.position];
  const y = umbilicus - s.heightCm * step;
  const labelX = s.position === "midline" && (s.heightCm === 1 || s.heightCm === 2) ? 325 : x;
  const ticks = Array.from({ length: 9 }, (_, i) => {
    const n = 4 - i;
    const tick = umbilicus - n * step;
    return `<path d="M399 ${tick}h${n === 0 ? 24 : 16}" stroke="${ink}" stroke-width="2.5"/>
      <text x="446" y="${tick + 6}" font-weight="650" font-size="17" text-anchor="middle">${n > 0 ? "+" : ""}${n}</text>`;
  }).join("");
  return drawing("fundal_position", 488, 405, describe(s), `
    <path d="M110 0C103 52 135 93 110 175C85 255 69 313 91 405H381C403 313 387 255 362 175C337 93 369 52 362 0" fill="#f2cfad" stroke="#966d53" stroke-width="3"/>
    <path d="M122 93Q135 141 113 202T97 339M350 93Q337 141 359 202T375 339" stroke="#e4b591" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M91 366Q236 412 381 366L381 405H91Z" fill="#91b6ce" stroke="${edge}" stroke-width="2.5"/>
    <path d="M${x - 68} ${y + 53}Q${x - 64} ${y} ${x} ${y}T${x + 68} ${y + 53}L${x + 60} ${y + 65}Q${x} ${y + 73} ${x - 60} ${y + 65}Z" fill="#e6988b"/>
    <path d="M${x - 68} ${y + 53}Q${x - 64} ${y} ${x} ${y}T${x + 68} ${y + 53}" stroke="#873e4a" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M236 65V377" stroke="#65564d" stroke-width="2" stroke-dasharray="7 6"/>
    <path d="M81 211H399" stroke="#565559" stroke-dasharray="5 4" stroke-width="1.8"/>
    ${s.heightCm ? `<path d="M${x} ${y}H399" stroke="${edge}" stroke-width="1.7" stroke-dasharray="4 4"/>` : ""}
    <rect x="399" y="88" width="68" height="243" rx="7" fill="white" stroke="${edge}" stroke-width="2"/>
    <text x="433" y="76" text-anchor="middle" font-weight="650" font-size="18">cm</text>
    ${ticks}
    ${label(54, 36, "Client’s right", "产妇右侧", 15)}
    ${label(427, 36, "Client’s left", "产妇左侧", 15)}
    ${label(236, 38, "Midline", "正中线", 17)}
    ${label(59, 184, "Umbilicus", "脐", 16)}
    <path d="M59 201V211H82" fill="none" stroke="${edge}" stroke-width="2"/>
    ${labelX !== x ? `<path d="M${x + 34} ${y + 38}h36" stroke="${edge}" stroke-width="2"/>` : ""}
    <rect x="${labelX - 43}" y="${y + 17}" width="86" height="42" rx="8" fill="#fff4ee"/>
    ${label(labelX, y + 37, "Fundus", "宫底")}
    <circle cx="236" cy="211" r="8" fill="#fae1c6" stroke="#734e3b" stroke-width="2.4"/>
    <path d="M234 207Q230 214 239 214" stroke="#834e39" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  `);
}

export const fundalPosition = {
  kind: "fundal_position",
  requiredSchemaVersion: "2.2",
  validate,
  renderSvg,
  selfCheck: ({ heightCm, position }, question) => checkPicture(question, { heightCm, position }),
  picture: s => ({ name: { en: "Fundal position", zh: "宫底位置" }, description: describe(s) }),
  fixtures: {
    valid: positions,
    invalid: [
      { spec: { ...positions[0], heightCm: 4.5 }, expectCode: "off_scale" },
      { spec: { ...positions[0], heightCm: -5 }, expectCode: "off_scale" },
      { spec: { ...positions[0], position: "center" }, expectCode: "bad_position" },
      { spec: { ...positions[0], caption: { en: "" } }, expectCode: "bad_caption" },
    ],
  },
} satisfies VisualKindModule<FundalPosition>;

registerVisual(fundalPosition);
