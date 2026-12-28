import { drawing, labels, edge, type Description } from "../../primitives/picture";
import { fmt } from "../../primitives/graphPaper";
import type { Feeding, Urinary } from "../equipment_setup";

// Local origin is the hip hinge on the mattress. The pillow, upper body,
// upper mattress and the tube at the nose share one rigid rotation.
function bed(x: number, y: number, angle: number) {
  return `<g transform="translate(${x} ${y})" stroke-linejoin="round" stroke-linecap="round">
    <g stroke="${edge}" stroke-width="3">
      <path d="M-169 24V${374 - y}M178 24V${374 - y}" stroke-width="13"/>
      <path d="M-169 ${350 - y}H178" stroke="#8da5b3" stroke-width="9"/>
      ${[-169, 178].map(dx => `<circle cx="${dx}" cy="${382 - y}" r="13" fill="#c1d5df"/><circle cx="${dx}" cy="${382 - y}" r="5" fill="${edge}"/>`).join("")}
      <rect x="-238" y="25" width="473" height="15" rx="6" fill="#a1b9c7"/>
      <rect x="-6" width="238" height="25" rx="8" fill="#e9f3f8"/>
      <rect x="230" y="-54" width="12" height="91" rx="6" fill="#c6dce6"/>
    </g>
    <g transform="rotate(${angle})">
      <g stroke="${edge}" stroke-width="2.6">
        <rect x="-232" width="232" height="25" rx="8" fill="#e9f3f8"/>
        <path d="M-225 24H0" fill="none" stroke-width="6"/>
        <rect x="-244" y="-67" width="12" height="108" rx="6" fill="#b1cbd8"/>
        <path d="M-221 -7Q-232 -32 -208 -31Q-155 -34 -120 -15L-116 -1H-210Q-218 -1 -221 -7Z" fill="#fff" stroke="#91afc0"/>
      </g>
      <path d="M-173 -48H-113L-102 -11L-168 -24Z" fill="#aa7254" stroke="#78503e" stroke-width="2.2"/>
      <path d="M-202 -46C-202 -65 -185 -77 -165 -71L-157 -69L-149 -77L-146 -67L-134 -63Q-128 -62 -131 -55L-136 -42Q-139 -32 -154 -31L-169 -24Q-197 -23 -202 -46Z" fill="#c78e6a" stroke="#78503e" stroke-width="2.2"/>
      <path d="M-179 -73Q-212 -70 -210 -45Q-205 -10 -160 -22L-156 -34L-176 -45L-182 -62Z" fill="#374251"/>
      <path d="M-170 -39q3 -8 10 -3t1 10" fill="#c78e6a" stroke="#78503e" stroke-width="2"/>
      <path d="M-170 -61l8 -1M-166 -66l-7 1M-139 -63l-1 6" stroke="#573936" stroke-width="2.3" fill="none"/>
      <path d="M-130 -49Q-115 -63 -81 -60L7 -49L24 -1H-106Q-133 -3 -136 -30Z" fill="#79bfc6" stroke="#36687a" stroke-width="2.5"/>
      <path d="M-123 -51Q-120 -35 -133 -23" stroke="#e6fcfc" stroke-width="5" fill="none"/>
      <path d="M-119 -24L-76 -18L-33 -29L-13 -26L-24 -17L-71 -6L-120 -8Q-133 -15 -119 -24Z" fill="#c78e6a" stroke="#78503e" stroke-width="2"/>
      <path d="M-103 -45Q-130 -51 -132 -20L-124 -8L-99 -17Z" fill="#93d4d7" stroke="#36687a" stroke-width="2"/>
    </g>
    <path d="M-22 -44Q2 -56 48 -48L129 -29Q161 -18 182 -40Q189 -64 205 -56L220 -5Q215 0 196 0H-18Q-34 -25 -22 -44Z" fill="#a0cadf" stroke="#486f8a" stroke-width="2.5"/>
    <path d="M15 -46Q3 -34 8 -4M79 -35Q69 -24 75 -13M174 -30L158 -6" stroke="#75a6c0" stroke-width="3" fill="none"/>
    <path d="M-27 -45Q-32 -17 -21 -2" stroke="#e0f0f6" stroke-width="7" fill="none"/>
  </g>
  <path d="M22 397H536" stroke="#a5bac5" stroke-width="3"/>`;
}

function tubing(path: string, color: string) {
  return `<path d="${path}" fill="none" stroke="#fff" stroke-width="12"/>
    <path d="${path}" fill="none" stroke="${edge}" stroke-width="8"/>
    <path d="${path}" fill="none" stroke="${color}" stroke-width="4.5"/>`;
}

export function drawDrainage(s: Urinary, bilingual: boolean, description: Description) {
  const label = labels(bilingual);
  const rail = s.bagPosition === "rail_above_bladder";
  const hook = rail ? 65 : 263;
  const tube = rail ? "M281 206C317 206 295 89 381 89" : "M281 206C320 207 307 287 381 287";
  return drawing("equipment_setup", 554, 418, description, `
    ${bed(282, 230, 6)}
    <path d="M298 205H531" stroke="#564b78" stroke-dasharray="6 5" stroke-width="2"/>
    <g stroke="${edge}" stroke-linejoin="round">
      <path d="M345 261V80Q345 65 360 65H475Q493 65 493 80V261" fill="none" stroke-width="14"/>
      <path d="M345 261V80Q345 65 360 65H475Q493 65 493 80V261M345 120H493" fill="none" stroke="#b9ceda" stroke-width="8"/>
      <rect x="335" y="252" width="20" height="18" rx="4" fill="#7d99ac" stroke-width="2"/>
      <rect x="483" y="252" width="20" height="18" rx="4" fill="#7d99ac" stroke-width="2"/>
    </g>
    <g fill="none" stroke="${edge}" stroke-width="2">
      <path d="M421 45V58M276 138V184M174 300V263"/>
    </g>
    ${label(421, 24, "Side rail", "床栏", 18)}
    ${label(276, 114, "Bladder", "膀胱", 18)}
    ${label(174, 321, "Bed frame", "床架", 18)}
    <path d="M264 199Q264 188 278 190Q295 188 295 201Q295 213 285 217L282 222H276L273 217Q264 211 264 199Z" fill="#e8dcf5" stroke="#654c83" stroke-width="2.5"/>
    ${tubing(tube, "#fae6a0")}
    <g transform="translate(417 ${hook})" stroke-linejoin="round">
      <path d="M-11 0Q-11 -11 0 -11T11 0V15L34 30M11 15H-8L-30 30" fill="none" stroke="#2c495b" stroke-width="6"/>
      <path d="M-36 23H-23V37H-36Z" stroke="${edge}" fill="#fff" stroke-width="2"/>
      <path d="M-50 30H50V87Q50 99 38 101L7 107V118H-7V107L-38 101Q-50 99 -50 87Z" fill="#fbfeff" stroke="${edge}" stroke-width="3"/>
      <path d="M-45 67H45V87Q45 94 35 96L0 102L-35 96Q-45 94 -45 87Z" fill="#f6cb63"/>
      <path d="M-45 67H45" stroke="#b88224" stroke-width="2.6"/>
      <path d="M-38 43H-23M-38 53H-28M-38 63H-23M-38 73H-28M-38 83H-23" stroke="${edge}" stroke-width="2.3"/>
      <path d="M-14 113H14" stroke="#287273" stroke-width="7" stroke-linecap="round"/>
      <path d="M24 42V83" stroke="#c4d8de" stroke-width="4"/>
    </g>`);
}

export function drawFeeding(s: Feeding, bilingual: boolean, description: Description) {
  const label = labels(bilingual);
  const angle = s.headAngleDeg;
  const rad = angle * Math.PI / 180;
  const x = 326;
  const y = 269;
  const noseX = fmt(x - 146 * Math.cos(rad) + 67 * Math.sin(rad));
  const noseY = fmt(y - 146 * Math.sin(rad) - 67 * Math.cos(rad));
  // The arc and numeric indicator use the very same angle as the deck.
  const arc = angle === 0 ? "" :
    `<path d="M${x - 108} ${y}A108 108 0 0 1 ${fmt(x - 108 * Math.cos(rad))} ${fmt(y - 108 * Math.sin(rad))}" stroke="#305e80" stroke-width="3" fill="none"/>`;
  return drawing("equipment_setup", 587, 418, description, `
    ${bed(x, y, angle)}
    <path d="M${x} ${y}h-166" stroke="${edge}" stroke-dasharray="6 4" stroke-width="2"/>
    ${arc}
    <path d="M${x} ${y}V317" fill="none" stroke="${edge}" stroke-width="2.3"/>
    <circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="${edge}" stroke-width="3"/>
    <rect x="205" y="317" width="242" height="55" rx="8" fill="#fff" stroke="${edge}" stroke-width="2.5"/>
    ${label(277, 343, "Head of bed", "床头", 18)}
    <rect x="351" y="324" width="86" height="41" rx="7" fill="#143d54"/>
    <text x="394" y="353" text-anchor="middle" font-size="24" font-weight="700" fill="white">${angle}°</text>
    <path d="M26 391V21Q26 12 35 12H77V26" fill="none" stroke="#688599" stroke-width="8" stroke-linecap="round"/>
    <path d="M5 391H67" stroke="${edge}" stroke-width="10" stroke-linecap="round"/>
    <path d="M77 117V148" stroke="${edge}" stroke-width="7"/>
    ${tubing(`M89 159C124 154 97 ${fmt(Number(noseY) - 130)} ${noseX} ${noseY}`, "#e4bd70")}
    <g stroke="${edge}" stroke-width="2.6">
      <path d="M47 31H107V99L84 116V125H70V116L47 99Z" fill="#fff" stroke-linejoin="round"/>
      <path d="M52 56H102V96L77 112L52 96Z" fill="#edd1a0" stroke="none"/>
      <path d="M52 56H102" stroke="#b3853a"/>
      <path d="M59 41V90" stroke="#c5dce5" stroke-width="4"/>
      <rect x="23" y="131" width="69" height="55" rx="7" fill="#b7d3e2"/>
      <rect x="29" y="138" width="57" height="28" rx="4" fill="#143d54"/>
      <path d="M35 176h11m5 0h11" stroke-linecap="round" stroke-width="5"/>
      <circle cx="78" cy="176" r="4" fill="#2b8679"/>
    </g>
    <text x="58" y="158" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">RUN</text>
    <path d="M108 47H132" stroke="${edge}" stroke-width="2" fill="none"/>
    ${label(199, 43, "Feeding bag", "营养液袋", 18)}
  `);
}
