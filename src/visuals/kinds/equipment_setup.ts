import { registerVisual, type RenderOptions, type VisualError, type VisualKindModule } from "../registry";
import { checkCaption, checkPicture, type Caption } from "../primitives/picture";
import { drawMask, drawValve } from "./equipment/airway";
import { drawDrainage, drawFeeding } from "./equipment/bed";
import { drawPiggyback } from "./equipment/iv";

type Setup = Caption & { kind: "equipment_setup" };
type Clamp = "open" | "closed";

// One height-dependent channel, upstream check valve. This is not a
// prescription for a specific distance or a cassette-regulated pump.
export type Piggyback = Setup & {
  equipment: "iv_piggyback";
  connection: "upper_y_below_check_valve";
  secondaryHeight: "higher" | "lower" | "level";
  primaryClamp: Clamp;
  secondaryClamp: Clamp;
};
export type Mask = Setup & {
  equipment: "non_rebreather";
  reservoir: "full" | "nearly_collapsed";
  flowLpm: number;
};
export type Urinary = Setup & {
  equipment: "urinary_drainage";
  bagPosition: "frame_below_bladder" | "rail_above_bladder";
};
export type Feeding = Setup & {
  equipment: "tube_feeding";
  feedingRunning: true;
  headAngleDeg: number;
};
export type Valve = Setup & {
  equipment: "speaking_valve";
  cuff: "inflated" | "deflated";
};
export type EquipmentSetup = Piggyback | Mask | Urinary | Feeding | Valve;

const names = {
  iv_piggyback: { en: "IV setup", zh: "静脉输液" },
  non_rebreather: { en: "Non-rebreather mask", zh: "非重复呼吸面罩" },
  urinary_drainage: { en: "Urinary drainage", zh: "导尿装置" },
  tube_feeding: { en: "Tube feeding", zh: "管饲" },
  speaking_valve: { en: "Speaking valve", zh: "发声阀" },
};

const sample: Piggyback = {
  kind: "equipment_setup", equipment: "iv_piggyback", connection: "upper_y_below_check_valve",
  secondaryHeight: "lower", primaryClamp: "open", secondaryClamp: "open",
};
export const setups: Piggyback[] = [
  sample, { ...sample, secondaryHeight: "higher" },
  { ...sample, secondaryHeight: "higher", secondaryClamp: "closed" },
];

export const equipmentPairs = [
  [{ kind: "equipment_setup", equipment: "non_rebreather", flowLpm: 5, reservoir: "nearly_collapsed" },
   { kind: "equipment_setup", equipment: "non_rebreather", flowLpm: 15, reservoir: "full" }],
  [{ kind: "equipment_setup", equipment: "urinary_drainage", bagPosition: "rail_above_bladder" },
   { kind: "equipment_setup", equipment: "urinary_drainage", bagPosition: "frame_below_bladder" }],
  [{ kind: "equipment_setup", equipment: "tube_feeding", feedingRunning: true, headAngleDeg: 5 },
   { kind: "equipment_setup", equipment: "tube_feeding", feedingRunning: true, headAngleDeg: 40 }],
  [{ kind: "equipment_setup", equipment: "speaking_valve", cuff: "inflated" },
   { kind: "equipment_setup", equipment: "speaking_valve", cuff: "deflated" }],
] satisfies EquipmentSetup[][];

function validate(s: EquipmentSetup): VisualError[] {
  if (s?.kind !== "equipment_setup" || typeof s.equipment !== "string" || !Object.prototype.hasOwnProperty.call(names, s.equipment)) {
    return [{ path: "equipment", code: "bad_equipment", message: "expected an equipment setup" }];
  }
  const errors = checkCaption(s);
  const fields = new Set(["kind", "caption", "equipment"]);
  function requireField(path: string, valid: boolean, code: string, message: string) {
    fields.add(path);
    if (!valid) errors.push({ path, code, message });
  }
  switch (s.equipment) {
    case "iv_piggyback":
      requireField("connection", s.connection === "upper_y_below_check_valve", "bad_connection", "unsupported tubing layout");
      requireField("secondaryHeight", ["higher", "lower", "level"].includes(s.secondaryHeight), "bad_height", "unknown relative height");
      for (const path of ["primaryClamp", "secondaryClamp"] as const) {
        requireField(path, ["open", "closed"].includes(s[path]), "bad_clamp", "expected open or closed");
      }
      break;
    case "non_rebreather":
      requireField("reservoir", ["full", "nearly_collapsed"].includes(s.reservoir), "bad_reservoir", "unknown reservoir shape");
      requireField("flowLpm", Number.isInteger(s.flowLpm) && s.flowLpm >= 0 && s.flowLpm <= 15, "bad_flow", "use a whole L/min from 0 to 15");
      break;
    case "urinary_drainage":
      requireField("bagPosition", ["frame_below_bladder", "rail_above_bladder"].includes(s.bagPosition), "bad_bag", "unknown bag position");
      break;
    case "tube_feeding":
      requireField("feedingRunning", s.feedingRunning === true, "bad_running", "only a running feed is modeled");
      requireField("headAngleDeg", Number.isInteger(s.headAngleDeg) && s.headAngleDeg >= 0 && s.headAngleDeg <= 45, "bad_angle", "use a whole degree from 0 to 45");
      break;
    case "speaking_valve":
      requireField("cuff", ["inflated", "deflated"].includes(s.cuff), "bad_cuff", "unknown cuff shape");
      break;
  }
  for (const path of Object.keys(s)) {
    if (!fields.has(path)) errors.push({ path, code: "foreign_field", message: "does not belong to this equipment" });
  }
  return errors;
}

export function describeSetup(s: EquipmentSetup) {
  switch (s.equipment) {
    case "iv_piggyback": {
      const height = {
        higher: ["higher than", "高于左侧主袋"], lower: ["lower than", "低于左侧主袋"], level: ["level with", "与左侧主袋等高"],
      }[s.secondaryHeight];
      const state = (c: Clamp) => c === "open" ? "打开" : "关闭";
      return {
        en: `The fluid level in the secondary bag on the right is ${height[0]} that in the primary bag on the left. Each has a drip chamber. The secondary roller clamp is ${s.secondaryClamp}. The line joins the primary line at the upper Y-site below its back-check valve. One line runs through the pump and the ${s.primaryClamp} primary roller clamp toward the patient.`,
        zh: `右侧副袋的液面${height[1]}。两袋各有一个滴斗。副管滚轮夹${state(s.secondaryClamp)}。副管在主管止回阀下方的上端 Y 型接口接入。汇合后的管路通过输液泵和${state(s.primaryClamp)}的主管滚轮夹，通向患者。`,
      };
    }
    case "non_rebreather": {
      const full = s.reservoir === "full";
      return {
        en: `A mask covers the nose and mouth. The reservoir below it ${full ? "has rounded sides with a wide space between them" : "has creases and its sides almost touch"}. Tubing leads to an oxygen flowmeter. The center of the ball is at ${s.flowLpm} L/min.`,
        zh: `面罩罩住口鼻。下方储氧袋${full ? "两侧向外鼓起，中间空间较大" : "有褶皱，两侧几乎贴在一起"}。管路接至氧气流量计，浮球中心对准 ${s.flowLpm} 升/分刻度。`,
      };
    }
    case "urinary_drainage": {
      const rail = s.bagPosition === "rail_above_bladder";
      return {
        en: `A client lies in bed. Tubing runs from the bladder to a bag hanging ${rail ? "from the top of the side rail, above the bladder" : "from the bed frame, below the bladder"}. The bag contains yellow fluid and is clear of the floor.`,
        zh: `患者卧床，导尿管从膀胱通向集尿袋。集尿袋挂在${rail ? "升起的床栏上，高于膀胱" : "床架上，低于膀胱"}，内有黄色液体，未触及地面。`,
      };
    }
    case "tube_feeding":
      return {
        en: `Tubing runs from a feeding bag through a pump to the client's nose. The pump reads RUN. The head section of the bed supports the upper body at ${s.headAngleDeg} degrees from horizontal.`,
        zh: `管路从营养液袋经过营养泵通向患者鼻孔。泵显示运行中。床头支撑着患者上身，与水平面成 ${s.headAngleDeg} 度角。`,
      };
    case "speaking_valve": {
      const full = s.cuff === "inflated";
      return {
        en: `Side view. A one-way speaking valve is attached to the outer end of the tracheostomy tube. The cuff ${full ? "bulges out to both walls of the trachea" : "lies flat against the tube with space on both sides"}. The pilot balloon on the inflation line is ${full ? "rounded" : "flat"}.`,
        zh: `侧面剖视图。气管切开套管外端接有单向发声阀。套囊${full ? "向外鼓起，紧贴两侧气管壁" : "贴在套管上，与两侧气管壁之间均有空隙"}。充气管末端的指示气囊${full ? "鼓起" : "扁平"}。`,
      };
    }
  }
}

function renderSvg(s: EquipmentSetup, { bilingual = false }: RenderOptions = {}) {
  const description = describeSetup(s);
  switch (s.equipment) {
    case "iv_piggyback": return drawPiggyback(s, bilingual, description);
    case "non_rebreather": return drawMask(s, bilingual, description);
    case "urinary_drainage": return drawDrainage(s, bilingual, description);
    case "tube_feeding": return drawFeeding(s, bilingual, description);
    case "speaking_valve": return drawValve(s, bilingual, description);
  }
}

export const equipmentSetup = {
  kind: "equipment_setup",
  requiredSchemaVersion: "2.2",
  validate,
  renderSvg,
  selfCheck: ({ kind, caption, ...cues }, question) => checkPicture(question, cues),
  picture: s => ({ name: names[s.equipment], description: describeSetup(s), portrait: s.equipment === "iv_piggyback" }),
  fixtures: {
    valid: [...setups, ...equipmentPairs.flat(), { ...sample, secondaryHeight: "level", primaryClamp: "closed", secondaryClamp: "closed" }],
    invalid: [
      { spec: { ...sample, equipment: "other" }, expectCode: "bad_equipment" },
      { spec: { ...sample, connection: "downstream" }, expectCode: "bad_connection" },
      { spec: { ...sample, secondaryHeight: "unknown" }, expectCode: "bad_height" },
      { spec: { ...sample, primaryClamp: "loose" }, expectCode: "bad_clamp" },
      { spec: { ...sample, secondaryClamp: false }, expectCode: "bad_clamp" },
      { spec: { ...equipmentPairs[0][0], flowLpm: 16 }, expectCode: "bad_flow" },
      { spec: { ...equipmentPairs[0][0], reservoir: null }, expectCode: "bad_reservoir" },
      { spec: { ...equipmentPairs[1][0], bagPosition: "bed" }, expectCode: "bad_bag" },
      { spec: { ...equipmentPairs[2][0], headAngleDeg: -1 }, expectCode: "bad_angle" },
      { spec: { ...equipmentPairs[2][0], feedingRunning: false }, expectCode: "bad_running" },
      { spec: { ...equipmentPairs[3][0], cuff: "" }, expectCode: "bad_cuff" },
      { spec: { ...equipmentPairs[3][0], pilotBalloon: true }, expectCode: "foreign_field" },
    ],
  },
} satisfies VisualKindModule<EquipmentSetup>;

registerVisual(equipmentSetup);
