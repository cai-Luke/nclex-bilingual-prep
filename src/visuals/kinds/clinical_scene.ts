import { registerVisual, type Picture, type RenderOptions, type VisualError, type VisualKindModule } from "../registry";
import { checkCaption, checkPicture, type Caption } from "../primitives/picture";
import { describeMeal, drawMeal } from "./scenes/mealTray";
import { airflowFrames, describeAirflow, drawAirflow } from "./scenes/roomAirflow";
import { describeSkinTest, drawSkinTest } from "./scenes/skinTest";

type Scene = Caption & { kind: "clinical_scene" };
type Side = "left" | "right";
export type Flow = "in" | "out";
export type MealTray = Scene & { scene: "meal_tray"; untouchedSide: Side; plate: "blue" | "ivory" };
export type RoomAirflow = Scene & { scene: "room_airflow"; roomA: Flow; roomB: Flow };
export type SkinTest = Scene & { scene: "skin_test"; markStartMm: number; markEndMm: number; rednessMm: number };
export type ClinicalScene = MealTray | RoomAirflow | SkinTest;

const meal: MealTray = { kind: "clinical_scene", scene: "meal_tray", untouchedSide: "left", plate: "blue" };
const air: RoomAirflow = { kind: "clinical_scene", scene: "room_airflow", roomA: "in", roomB: "out" };
const skin: SkinTest = { kind: "clinical_scene", scene: "skin_test", markStartMm: 9, markEndMm: 21, rednessMm: 24 };

export const mealSamples: MealTray[] = [meal, { ...meal, untouchedSide: "right" }, { ...meal, plate: "ivory" }];
export const airSamples: RoomAirflow[] = [
  air, { ...air, roomA: "out" }, { ...air, roomB: "in" }, { ...air, roomA: "out", roomB: "in" },
];
export const rulerSamples: SkinTest[] = [skin, { ...skin, markEndMm: 17 }, { ...skin, rednessMm: 18 }];

function validate(s: ClinicalScene): VisualError[] {
  if (s?.kind !== "clinical_scene") return [{ path: "kind", code: "bad_kind", message: "expected clinical_scene" }];
  const errors = checkCaption(s);
  const fields = new Set(["kind", "caption", "scene"]);
  function requireField(path: string, valid: boolean, message: string) {
    fields.add(path);
    if (!valid) errors.push({ path, code: "bad_scene_field", message });
  }
  switch (s.scene) {
    case "meal_tray":
      requireField("untouchedSide", ["left", "right"].includes(s.untouchedSide), "expected left or right");
      requireField("plate", ["ivory", "blue"].includes(s.plate), "expected ivory or blue");
      break;
    case "room_airflow":
      for (const k of ["roomA", "roomB"] as const) requireField(k, ["in", "out"].includes(s[k]), "expected in or out");
      break;
    case "skin_test":
      requireField("markStartMm", Number.isInteger(s.markStartMm) && s.markStartMm > 0 && s.markStartMm < 30,
        "use a whole millimeter between 1 and 29");
      requireField("markEndMm", Number.isInteger(s.markEndMm) && s.markEndMm > s.markStartMm && s.markEndMm <= 30,
        "use a whole millimeter after the first mark and at most 30");
      requireField("rednessMm", Number.isInteger(s.rednessMm) && s.rednessMm >= 2 && s.rednessMm <= 26,
        "use a whole width of 2 to 26 mm");
      break;
    default:
      return [{ path: "scene", code: "bad_scene", message: "unknown clinical scene" }];
  }
  for (const path of Object.keys(s)) {
    if (!fields.has(path)) errors.push({ path, code: "foreign_field", message: "does not belong to this scene" });
  }
  return errors;
}

function picture(s: ClinicalScene): Picture {
  switch (s.scene) {
    case "meal_tray": return { name: { en: "Breakfast", zh: "早餐" }, description: describeMeal(s) };
    case "room_airflow": return {
      name: { en: "Doorways", zh: "病房门口" }, description: describeAirflow(s), storyboard: b => airflowFrames(s, b),
    };
    case "skin_test": return { name: { en: "Forearm", zh: "前臂" }, description: describeSkinTest(s) };
  }
}

function renderSvg(s: ClinicalScene, { bilingual = false, stillAtSec }: RenderOptions = {}) {
  switch (s.scene) {
    case "meal_tray": return drawMeal(s, bilingual);
    case "room_airflow": return drawAirflow(s, bilingual, stillAtSec);
    case "skin_test": return drawSkinTest(s, bilingual);
  }
}

export const clinicalScene = {
  kind: "clinical_scene",
  requiredSchemaVersion: "2.3",
  validate,
  renderSvg,
  picture,
  selfCheck: ({ kind, caption, ...cues }, question) => checkPicture(question, cues),
  fixtures: {
    valid: [...mealSamples, ...airSamples, ...rulerSamples],
    invalid: [
      { spec: { ...meal, scene: "other" }, expectCode: "bad_scene" },
      { spec: { ...meal, untouchedSide: "both" }, expectCode: "bad_scene_field" },
      { spec: { ...meal, plate: "green" }, expectCode: "bad_scene_field" },
      { spec: { ...meal, roomA: "in" }, expectCode: "foreign_field" },
      { spec: { ...air, roomA: undefined }, expectCode: "bad_scene_field" },
      { spec: { ...air, roomB: "positive" }, expectCode: "bad_scene_field" },
      { spec: { ...air, svg: "<svg/>" }, expectCode: "foreign_field" },
      { spec: { ...skin, markStartMm: 0 }, expectCode: "bad_scene_field" },
      { spec: { ...skin, markEndMm: 9 }, expectCode: "bad_scene_field" },
      { spec: { ...skin, markEndMm: 31 }, expectCode: "bad_scene_field" },
      { spec: { ...skin, rednessMm: 12.3 }, expectCode: "bad_scene_field" },
      { spec: { ...skin, caption: { zh: "前臂" } }, expectCode: "bad_caption" },
    ],
  },
} satisfies VisualKindModule<ClinicalScene>;

registerVisual(clinicalScene);
