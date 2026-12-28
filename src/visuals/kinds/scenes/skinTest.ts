import { drawing, ink, labels } from "../../primitives/picture";
import type { SkinTest } from "../clinical_scene";

export function describeSkinTest({ markStartMm, markEndMm, rednessMm }: SkinTest) {
  const a = 15 - rednessMm / 2;
  const b = 15 + rednessMm / 2;
  return {
    en: `A millimeter ruler crosses the inner forearm. Redness extends from about ${a} to ${b} mm. Two pen marks meet the ruler at ${markStartMm} and ${markEndMm} mm.`,
    zh: `毫米尺横放在前臂内侧。发红的范围约从 ${a} 毫米到 ${b} 毫米，两条笔迹分别对准 ${markStartMm} 毫米和 ${markEndMm} 毫米的刻度。`,
  };
}

// Tick and marker positions share a physical scale. Redness is an
// independent width centered on the ruler, never a measurement input.
const x = (mm: number) => 30 + 12 * mm;
export function drawSkinTest(s: SkinTest, bilingual: boolean) {
  const ticks = Array.from({ length: 31 }, (_, mm) => `
    <g transform="translate(${x(mm)} 194)">
      <path d="M0 0V${mm % 5 ? 14 : 25}" stroke="${ink}" stroke-width="${mm % 5 ? 1.8 : 2.6}"/>
      ${mm % 5 ? "" : `<text y="47" font-size="21" font-weight="650" text-anchor="middle">${mm}</text>`}
    </g>`).join("");
  const mark = (mm: number) => `<path d="M${x(mm)} 138V194" stroke="#223972" stroke-width="5" stroke-linecap="round"/>`;
  return drawing("clinical_scene", 420, 313, describeSkinTest(s), `
    <path d="M86 -3Q108 10 85 39C53 77 25 166 13 317H407C395 166 367 77 335 39Q312 10 334 -3" fill="#eabe99" stroke="#9c7159" stroke-width="3"/>
    <path d="M92 24Q204 43 324 24M128 42Q198 53 258 46" fill="none" stroke="#b27e61" stroke-width="2.5" stroke-linecap="round"/>
    <g transform="translate(210 174) scale(${s.rednessMm * 6} 93)" fill="#c9414a">
      <ellipse rx="1" ry="1" opacity=".38"/>
      <ellipse rx=".95" ry=".92" opacity=".18"/>
      <ellipse rx=".88" ry=".82" opacity=".12"/>
    </g>
    ${mark(s.markStartMm)}${mark(s.markEndMm)}
    <rect x="6" y="194" width="408" height="65" rx="4" fill="#fffcf0" stroke="${ink}" stroke-width="2.4"/>
    ${ticks}
    ${labels(bilingual)(210, 287, "mm", "毫米", 20)}`);
}
