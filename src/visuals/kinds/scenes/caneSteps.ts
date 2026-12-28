import { drawing, edge, ink, labels } from "../../primitives/picture";
import type { CaneSteps } from "../clinical_scene";

export function describeSteps(s: CaneSteps) {
  const first = s.firstFoot, next = first === "left" ? "right" : "left";
  const hand = s.caneHand === "left" ? "左" : "右";
  const foot = first === "left" ? "左" : "右";
  return {
    en: `Overhead view, toes pointing up the page. The ${s.caneHand} hand holds the cane throughout. Both feet and the cane start together. Frame 1, the cane moves forward. Frame 2, the ${first} foot moves up to it. Frame 3, the ${next} foot comes even with the other foot.`,
    zh: `俯视图，脚尖朝向图的上方。患者始终用${hand}手持杖。起初双脚和手杖并排。第 1 步，手杖向前移。第 2 步，${foot}脚向前迈到手杖旁。第 3 步，${foot === "左" ? "右" : "左"}脚跟上，与另一只脚并齐。`,
  };
}

// A pair of opposite lasts. Letters stay upright when the shoe is reflected.
function shoe(left: boolean) {
  return `<g transform="scale(${left ? 1 : -1} 1)" stroke-linejoin="round">
    <path d="M-15 18C-16 6 -23 -16 -12 -29C-4 -39 12 -37 15 -25Q19 -15 14 1L14 22Q14 34 1 34Q-15 34 -15 18Z" fill="#fff" stroke="${ink}" stroke-width="2.5"/>
    <path d="M-12 19C-13 6 -20 -16 -10 -27Q1 -38 11 -26Q16 -19 11 2L11 22Q10 30 0 30Q-12 30 -12 19Z" fill="#4b829d" stroke="#285775" stroke-width="1.8"/>
    <path d="M-14 -18Q0 -22 13 -19M-11 10Q-1 17 10 10" fill="none" stroke="#23516c" stroke-width="2"/>
    <path d="M-9 -12H8M-9 -5H8M-8 2H8" stroke="#f7fbfc" stroke-width="3" stroke-linecap="round"/>
    <path d="M-11 11Q0 5 10 11V21Q10 30 0 30Q-11 30 -11 21Z" fill="#183d54"/>
  </g>
  <text y="25" font-weight="750" font-size="17" fill="white" text-anchor="middle">${left ? "L" : "R"}</text>`;
}

// The grip and fingers move with the tip. The cuff faces the shoes.
function grip(left: boolean) {
  return `<g transform="scale(${left ? -1 : 1} 1)" stroke-width="2.2" stroke-linejoin="round">
    <circle cy="-26" r="8" fill="#34495e" stroke="#203649"/>
    <path d="M0 -26V13" stroke="#25384a" stroke-width="11" stroke-linecap="round"/>
    <path d="M0 -23V13" stroke="#daaa53" stroke-width="6" stroke-linecap="round"/>
    <path d="M-22 9Q-16 -10 -7 -13L6 -12Q16 -12 15 -4V7Q10 17 0 16L-11 23Z" fill="#d79768" stroke="#845138"/>
    <path d="M0 -14V22" stroke="#4b3827" stroke-width="13" stroke-linecap="round"/>
    <path d="M-16 -5Q-9 -21 4 -16Q9 -12 4 -8L-2 -4 M10 12H0Q-6 11 -5 6V-3Q-4 -7 2 -7H13Q17 -6 16 2Q17 11 10 12Z" fill="#f0ba84" stroke="#845138" stroke-linecap="round"/>
    <path d="M-5 -1H11M-5 5H11" stroke="#976447" stroke-linecap="round" stroke-width="1.7"/>
    <path d="M-20 4L-7 24L-16 30L-28 11Z" fill="#6f759f" stroke="#424d70"/>
  </g>`;
}

export function drawSteps(s: CaneSteps, bilingual: boolean) {
  const label = labels(bilingual);
  const positions = { left: 82, right: 130, cane: s.caneHand === "left" ? 32 : 180 };
  const order = ["cane", s.firstFoot, s.firstFoot === "left" ? "right" : "left"] as const;
  function frame(n: number) {
    const icons = (["left", "right", "cane"] as const).map(key => {
      const step = order.indexOf(key) + 1;
      return `<g transform="translate(${positions[key]} 0)">
        ${n === step ? `<path d="M0 166V114M-8 123L0 114L8 123" fill="none" stroke="${edge}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
        <g transform="translate(0 ${n >= step ? 72 : 159})">
          ${key === "cane" ? grip(s.caneHand === "left") : shoe(key === "left")}
        </g>
      </g>`;
    }).join("");
    return `<g transform="translate(${5 + n % 2 * 218} ${59 + Math.floor(n / 2) * 213})">
      <rect x="1" y="1" width="210" height="205" rx="12" fill="#fff" stroke="#8ba9b5" stroke-width="2"/>
      <path d="M2 72H210M2 159H210" stroke="#c1d6df" stroke-width="2.5" stroke-dasharray="7 5"/>
      ${n ? `<circle cx="106" cy="21" r="16" fill="${ink}"/><text x="106" y="29" fill="#fff" font-size="23" font-weight="750" text-anchor="middle">${n}</text>`
        : label(106, 26, "Start", "起始", 19)}
      ${icons}
    </g>`;
  }
  return drawing("clinical_scene", 440, 486, describeSteps(s), `
    ${label(70, 27, "L · Left", "左脚", 20)}${label(190, 27, "R · Right", "右脚", 20)}
    <g transform="translate(311 28)" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-9 -18H13M0 -17V20" stroke="#4b3827" stroke-width="8"/>
      <path d="M0 -12V13" stroke="#daaa53" stroke-width="4"/>
      <path d="M-2 19H2" stroke="#34495e" stroke-width="8"/>
    </g>
    ${label(374, 27, "Cane", "手杖", 20)}
    ${[0, 1, 2, 3].map(frame).join("")}`);
}
