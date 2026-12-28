import { drawing, ink, labels } from "../../primitives/picture";
import type { Crib } from "../clinical_scene";

export function describeCrib({ shrimp }: Crib) {
  return {
    en: `Overhead view. The baby lies face up, eyes closed. Inside the rails, 1 is a fitted sheet stretched smooth over the mattress. 2 is a loose quilt beside the baby's legs. 3 is a pacifier in the baby's mouth with nothing attached. 4 is a plush shrimp ${shrimp === "crib" ? "inside the rails near the baby's head" : "on the shelf outside the rails"}. 5 is a folded blanket on the shelf.`,
    zh: `从上方看，婴儿仰卧，双眼闭合。床栏内，1 号是平整包住床垫的床笠。2 号是婴儿腿旁一条松散的小被子。3 号是婴儿嘴里的安抚奶嘴，没有系挂任何东西。4 号是毛绒小虾，放在${shrimp === "crib" ? "床栏内，靠近婴儿的头" : "床栏外的置物架上"}。5 号是置物架上叠好的毯子。`,
  };
}

const marker = (n: number, x: number, y: number) => `<g transform="translate(${x} ${y})">
  <circle r="16" stroke="white" stroke-width="3" fill="${ink}"/>
  <text y="7" text-anchor="middle" fill="#fff" font-size="21" font-weight="700">${n}</text>
</g>`;

// Soft curved tail, embroidered face and running stitches. Move the whole
// toy with its number, never a duplicate or a tether to the pacifier.
const plush = `<g stroke="#994739" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M-18 -26Q-61 -31 -57 -49Q-53 -60 -44 -50M-14 -33Q-38 -64 -18 -68Q-10 -69 -10 -59" fill="none" stroke-width="3.5"/>
  <path d="M-12 -26C36 -59 79 -5 56 30C47 44 24 56 -2 42L-6 25C27 28 34 3 1 -1Z" fill="#e88368"/>
  <path d="M5 -14C47 -24 58 31 2 39L-5 26Q32 22 8 -1Z" fill="#ffdab1"/>
  <path d="M-1 26C-23 7 -42 20 -26 37C-49 49 -17 67 4 40Q11 30 -1 26Z" fill="#ea765d"/>
  <path d="M-24 37L-8 34M-19 48L-9 40M36 -29Q21 -20 24 -9M60 -4Q46 -8 38 1M55 31Q42 18 35 20M23 47L22 33" fill="none"/>
  <path d="M-8 10Q-14 29 -3 26L6 10M5 12Q5 31 17 21L20 8" fill="#f49478"/>
  <path d="M-43 -13L-58 -6Q-63 -1 -47 3C-46 30 -5 29 17 14C35 1 20 -38 -8 -39Q-36 -41 -43 -13Z" fill="#ff9c7e"/>
  <path d="M-43 8Q-19 22 13 2L20 10Q4 28 -21 23Q-39 21 -43 8" fill="#ffe3c1" stroke="none"/>
  <path d="M-41 -16Q-16 -52 10 -25M10 -28Q2 -1 14 12M30 -30Q53 -22 56 -4M51 30Q35 48 16 43" fill="none" stroke="#fff1d9" stroke-width="2.2" stroke-dasharray="3 5"/>
  <g fill="#443345" stroke="none">
    <ellipse cx="-34" cy="-8" rx="4.2" ry="5.4"/><ellipse cx="-6" cy="-11" rx="4.5" ry="5.8"/>
    <circle cx="-35" cy="-10" r="1.5" fill="white"/><circle cx="-7" cy="-13" r="1.6" fill="white"/>
    <ellipse cx="-40" cy="1" rx="5" ry="3.5" fill="#df5c5b"/><ellipse cx="1" cy="-2" rx="6" ry="4" fill="#df5c5b"/>
  </g>
  <path d="M-26 -1Q-20 8 -14 -2" stroke="#633445" fill="none" stroke-width="3.2"/>
</g>`;

const limb = `<g stroke-width="2.6" stroke-linejoin="round">
  <path d="M-57 64Q-78 66 -76 47L-81 36Q-81 28 -76 29Q-74 22 -68 25Q-62 21 -59 29L-56 35Q-48 29 -49 39L-55 50Z" fill="#c88761" stroke="#85503d"/>
  <path d="M-23 47Q-35 40 -46 61L-56 46L-79 55Q-70 107 -34 90L-16 82Z" fill="#b7b0df" stroke="#655b94"/>
  <path d="M-44 138Q-65 150 -55 172L-43 193Q-58 206 -41 214Q-12 222 -13 197L-12 160L-3 139Z" fill="#b7b0df" stroke="#655b94"/>
  <path d="M-78 61L-53 51M-44 194L-14 188M-47 62L-43 74" fill="none" stroke="#796aa6"/>
</g>`;
const baby = `<g transform="translate(142 109)" stroke-linejoin="round" stroke-linecap="round">
  ${limb}<g transform="scale(-1 1)">${limb}</g>
  <path d="M-34 60C-32 42 34 42 34 60L42 130Q46 152 18 158H-18Q-46 152 -42 130Z" fill="#c4bfea" stroke="#655b94" stroke-width="2.8"/>
  <path d="M0 54V140L-19 166" fill="none" stroke="#8075b9" stroke-width="2.6"/>
  <g fill="#fff"><circle cy="78" r="3.5"/><circle cy="97" r="3.5"/><circle cy="116" r="3.5"/>
    <path d="M-22 75l3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM22 105l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>
  </g>
  <g fill="#d89970" stroke="#85503d" stroke-width="2.5">
    <ellipse cx="-48" cy="4" rx="10" ry="14"/><ellipse cx="48" cy="4" rx="10" ry="14"/>
    <path d="M-49 -5C-48 -69 48 -69 49 -5C59 60 -59 60 -49 -5Z"/>
  </g>
  <path d="M-48 -9C-54 -64 49 -68 49 -9Q39 -28 23 -26Q4 -36 -21 -25Q-43 -26 -48 -9" fill="#5e382d"/>
  <path d="M6 -39C-22 -33 -2 -15 8 -26" fill="none" stroke="#5e382d" stroke-width="6"/>
  <path d="M-31 -2Q-22 7 -13 -2M13 -2Q22 7 31 -2" fill="none" stroke="#4b302c" stroke-width="3.4"/>
  <path d="M-3 7Q0 10 3 7" fill="none" stroke="#99543c" stroke-width="2.2"/>
  <g fill="#d77b63"><ellipse cx="-31" cy="12" rx="9" ry="5"/><ellipse cx="31" cy="12" rx="9" ry="5"/></g>
  <path d="M0 18C-28 8 -25 36 0 35C25 36 28 8 0 18Z" fill="#a7e3d9" stroke="#215a68" stroke-width="2.2"/>
  <circle cy="24" r="7" fill="#29878b" stroke="#154e5c" stroke-width="2"/>
  <ellipse cy="32" rx="10" ry="7" stroke="#215a68" fill="none" stroke-width="3"/>
</g>`;

const quilt = `<g transform="translate(309 260) rotate(-7)" stroke-linejoin="round">
  <path d="M-77 -57Q-34 -70 -3 -60T72 -59Q66 -26 74 4T70 62Q36 51 -6 61T-77 53Q-63 32 -72 7T-77 -57Z" fill="#e1a04e" stroke="#996336" stroke-width="3"/>
  <path d="M-67 -50Q-27 -58 -4 -50T62 -48L65 50Q22 38 -9 51T-66 47Z" fill="#fff1cc"/>
  <path d="M-66 -50L-23 -53L-22 -17L-65 -14ZM-22 -17L21 -12L22 19L-22 18ZM-64 18H-22V53L-64 47ZM21 19L64 15L65 50L22 46ZM21 -45L62 -48V-18L21 -12Z" fill="#599c9d"/>
  <path d="M-22 -53V52M21 -45V46M-66 -14Q0 -19 21 -12L63 -18M-65 18L22 19L64 15" fill="none" stroke="#885d3c" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M-78 52Q-79 21 -59 3Q-56 35 -29 51Q-58 60 -78 52Z" fill="#ffe3a2" stroke="#996336" stroke-width="2.4"/>
</g>`;

export function drawCrib(s: Crib, bilingual: boolean) {
  const toyY = s.shrimp === "crib" ? 117 : 461;
  const rails = (count: number, gap: number) => Array.from({ length: count }, (_, i) =>
    `<path d="M${32 + i * gap} 0v12" stroke="#ae744f" stroke-width="5"/>`).join("");
  return drawing("clinical_scene", 440, 572, describeCrib(s), `
    <rect x="11" y="10" width="418" height="350" rx="24" fill="#f3ddbd" stroke="#885d3f" stroke-width="6"/>
    <g transform="translate(0 15)">${rails(16, 25)}</g><g transform="translate(0 343)">${rails(16, 25)}</g>
    <g transform="translate(27 3) rotate(90)">${rails(13, 25)}</g><g transform="translate(425 3) rotate(90)">${rails(13, 25)}</g>
    <rect x="26" y="26" width="388" height="318" rx="13" fill="#fff" stroke="#885d3f" stroke-width="4"/>
    <rect x="33" y="33" width="374" height="304" rx="12" fill="#dff2ee" stroke="#7bb4af" stroke-width="2"/>
    <path d="M36 36l12 12M404 36l-12 12M36 334l12 -12M404 334l-12 -12" stroke="#7bb4af" stroke-width="2"/>
    ${baby}${quilt}
    <rect x="12" y="385" width="416" height="177" rx="9" fill="#edd6b8" stroke="#936342" stroke-width="4"/>
    <path d="M15 518H425" stroke="#ab7350" stroke-width="4"/>
    ${labels(bilingual)(220, 539, "Shelf", "置物架", 19)}
    <g transform="translate(62 416)" stroke="#456c8d" stroke-width="2.7">
      <rect y="40" width="126" height="34" rx="14" fill="#80b1ce"/>
      <rect y="18" width="126" height="34" rx="14" fill="#a2c5e0"/>
      <rect width="126" height="34" rx="14" fill="#80b1ce"/>
      <path d="M14 21H111M14 43H111M14 64H111" opacity=".7"/>
      <path d="M85 1V73M99 1V73" stroke="#f4f4e7" stroke-width="7"/>
    </g>
    <g transform="translate(323 ${toyY})">${plush}</g>
    ${marker(1, 59, 292)}${marker(2, 242, 243)}${marker(3, 103, 135)}
    ${marker(4, 239, toyY - 41)}${marker(5, 62, 423)}`);
}
