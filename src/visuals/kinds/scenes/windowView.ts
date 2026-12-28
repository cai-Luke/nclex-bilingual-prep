import { drawing, labels } from "../../primitives/picture";
import type { WindowView } from "../clinical_scene";

export function describeWindow(s: WindowView) {
  const bent = s.today === "curved";
  return {
    en: `Yesterday the horizontal and vertical bars run straight across the window. Today the outer bars are straight. The bars through the center ${bent ? "bend in and out" : "are also straight"}.`,
    zh: `昨天，窗格的横线和竖线都是直的。今天，靠近窗框的线条仍然笔直，中央的线条${bent ? "呈波浪状弯曲" : "也都是直的"}。`,
  };
}

// Fixed outer panes. Both directions share the same central deformation,
// with smooth tangents where each bar rejoins the original grid.
function panes(curved: boolean) {
  const bars = (vertical: boolean, count: number) => Array.from({ length: count }, (_, i) => {
    const offset = (i - (count - 1) / 2) * 38;
    const end = vertical ? 95 : 171;
    const straight = `M${-end} ${offset}H${end}`;
    const bend = offset === 0 ? "C-45 0 -39 33 -12 13S25 -21 43 -8" : "C-45 0 -39 20 -12 8S25 -13 43 -5";
    return curved && Math.abs(offset) <= 38
      ? `<path d="M${-end} 0H-76${bend}Q57 0 76 0H${end}" transform="translate(0 ${offset})"/>`
      : `<path d="${straight}"/>`;
  }).join("");
  return `<g fill="none" stroke="#315468" stroke-width="4.4">
    ${bars(false, 5)}
    <g transform="rotate(-90)">${bars(true, 9)}</g>
  </g>`;
}

export function drawWindow(s: WindowView, bilingual: boolean) {
  const label = labels(bilingual);
  const panel = (y: number, today: boolean) => `<g transform="translate(200 ${y})">
    ${label(0, -133, today ? "Today" : "Yesterday", today ? "今天" : "昨天", 20)}
    <rect x="-183" y="-106" width="366" height="212" rx="5" fill="#f2cd9a" stroke="#8a6247" stroke-width="3"/>
    <rect x="-171" y="-95" width="342" height="190" fill="#dbf1fa"/>
    ${s.sky === "sun" ? '<circle cx="-121" cy="-50" r="23" fill="#ffdb8d"/>' :
      '<path d="M-167 -51Q-169 -70 -147 -70C-133 -95 -105 -85 -103 -68Q-82 -73 -79 -51Z" fill="#fff"/>'}
    <path d="M88 -58Q95 -74 109 -69C119 -89 141 -82 144 -66Q161 -70 163 -58Z" fill="#fff"/>
    <path d="M-171 54Q-113 13 -49 51T83 34Q122 12 171 36V96H-171Z" fill="#b6d6d6"/>
    <path d="M-171 53Q-133 27 -60 61T46 75Q93 59 171 67V96H-171Z" fill="#a3caa8"/>
    <path d="M-171 84Q-105 57 -20 88Q35 103 102 73Q131 61 171 57V96H-171Z" fill="#84b5a4"/>
    ${panes(today && s.today === "curved")}
    <rect x="-171" y="-95" width="342" height="190" stroke="#315468" stroke-width="6" fill="none"/>
    <rect x="-192" y="104" width="384" height="10" rx="3" fill="#d7a777" stroke="#8a6247" stroke-width="2.5"/>
  </g>`;
  return drawing("clinical_scene", 400, 551, describeWindow(s), panel(158, false) + panel(429, true));
}
