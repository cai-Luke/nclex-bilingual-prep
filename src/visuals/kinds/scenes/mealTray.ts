import { drawing, edge, labels } from "../../primitives/picture";
import type { MealTray } from "../clinical_scene";

export function describeMeal({ untouchedSide }: MealTray) {
  const left = untouchedSide === "left";
  return {
    en: `From the patient's seat. Before breakfast, each half of the plate holds the same toast, egg and berries. Afterward, the food on the ${untouchedSide} is still there. Only crumbs remain on the ${left ? "right" : "left"}. On the sheet, the stars on the ${left ? "right" : "left"} have pen strokes through them. The stars on the ${untouchedSide} have none.`,
    zh: `从患者的座位看，餐前盘子两边各有一份相同的吐司、鸡蛋和浆果。餐后，${left ? "左" : "右"}边的食物原封未动，${left ? "右" : "左"}边只剩碎屑。纸上${left ? "右" : "左"}半边的星星都被划掉了，${left ? "左" : "右"}半边的星星上没有笔迹。`,
  };
}

// Draw one serving twice, reflected across the plate. The same single
// side controls the food and the pen strokes, including in the mirror.
const serving = `
  <g stroke-linejoin="round">
    <path d="M-50 -12L-11 -51Q-4 -56 -4 -47V-12Q-4 -7 -10 -7H-46Q-54 -7 -50 -12Z" fill="#cb7335" stroke="#955027" stroke-width="2"/>
    <path d="M-43 -13L-10 -45V-13Z" fill="#ffdc95"/>
    <path d="M-27 -19l10 -10m-3 12 5 -5" stroke="#e7a456" stroke-width="3" stroke-linecap="round"/>
    <path d="M-42 18C-42 4 -29 -3 -16 3C-1 10 -2 22 -7 35C-12 47 -42 36 -42 18Z" fill="#fffdf4" stroke="#b79465" stroke-width="2"/>
    <circle cx="-23" cy="20" r="10" fill="#ffb426" stroke="#dc8b23" stroke-width="1.5"/>
    <path d="M-27 16q3 -3 6 -2" fill="none" stroke="#ffe295" stroke-width="3" stroke-linecap="round"/>
    <path d="M-61 4Q-64 -6 -55 -5Q-46 -7 -45 1Q-44 8 -52 18Q-59 14 -61 4" fill="#d95951" stroke="#a43b36" stroke-width="1.6"/>
    <path d="M-62 -6L-56 -5L-53 -10L-51 -5L-45 -5L-52 0Z" fill="#407456"/>
    <path d="M-57 3l1 2m5 -3v2m-3 4 1 2" stroke="#ffdda1" stroke-width="1.7"/>
    <g fill="#465b8b" stroke="#243e67" stroke-width="1.5">
      <circle cx="-17" cy="48" r="6"/><circle cx="-31" cy="44" r="5"/>
    </g>
  </g>`;
const crumbs = `<path d="M-39 -18l2 1m13 -4 1 -2m6 6 3 -1m-16 31 2 1m-10 1 1 2" stroke="#c48643" stroke-width="3.5" stroke-linecap="round"/>`;
const stars = [[33, 24], [94, 31], [161, 22], [54, 68], [118, 77], [177, 63]];

export function drawMeal(s: MealTray, bilingual: boolean) {
  const label = labels(bilingual);
  const mirror = s.untouchedSide === "left" ? 1 : -1;
  const tray = (x: number, before: boolean) => `
    <g transform="translate(${x} 133)">
      <rect x="-96" y="-82" width="192" height="166" rx="19" fill="#bdd7db" stroke="#648a94" stroke-width="2"/>
      <rect x="-89" y="-75" width="178" height="151" rx="15" fill="#daebeb" stroke="#8baeb6" stroke-width="2"/>
      <circle cy="3" r="73" fill="#97b3be"/>
      <circle r="73" fill="#fff" stroke="${edge}" stroke-width="2"/>
      <circle r="65" fill="${s.plate === "ivory" ? "#faf4e5" : "#e9f2fa"}" stroke="#afbfca" stroke-width="1.5"/>
      <g transform="scale(${mirror} 1)">${serving}<g transform="scale(-1 1)">${before ? serving : crumbs}</g></g>
    </g>`;
  const sheet = (marked: boolean) => stars.map(([x, y], i) => `
    <g transform="translate(${x} ${y})">
      <path d="M0 -12L3.6 -4L12 -4L5 2L7.5 11L0 6L-7.5 11L-5 2L-12 -4L-3.6 -4Z" fill="#f6c65b" stroke="#594528" stroke-linejoin="round" stroke-width="2"/>
      ${marked ? `<path d="M-14 -14L14 14M-13 15L14 -14" transform="rotate(${i % 2 ? 7 : -4})" stroke="#16499c" stroke-width="4" stroke-linecap="round"/>` : ""}
    </g>`).join("");
  return drawing("clinical_scene", 416, 424, describeMeal(s), `
    ${label(106, 24, "Before", "餐前", 20)}${label(310, 24, "After", "餐后", 20)}
    ${tray(106, true)}${tray(310, false)}
    ${label(208, 243, "Star sheet", "星星划消练习", 19)}
    <rect x="10" y="267" width="396" height="104" rx="5" fill="white" stroke="#8096a4" stroke-width="2"/>
    <g transform="translate(208 270) scale(${mirror} 1)">
      <g transform="translate(-198 0)">${sheet(false)}</g>
      <g transform="translate(198 0) scale(-1 1)">${sheet(true)}</g>
    </g>
    ${label(208, 398, "From the patient’s seat", "患者视角", 19)}`);
}
