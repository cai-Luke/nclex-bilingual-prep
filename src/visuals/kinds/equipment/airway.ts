import { drawing, labels, edge, ink, type Description } from "../../primitives/picture";
import type { Mask, Valve } from "../equipment_setup";

export function drawMask(s: Mask, bilingual: boolean, description: Description) {
  const label = labels(bilingual);
  const floatY = 282 - 13 * s.flowLpm;
  const marks = Array.from({ length: 16 }, (_, i) => {
    const y = 282 - 13 * i;
    return `<path d="M378 ${y}h${i % 5 ? 9 : 17}" stroke="${ink}" stroke-width="2"/>
      ${i % 5 ? "" : `<text x="401" y="${y + 6}" font-size="18" font-weight="650">${i}</text>`}`;
  }).join("");
  const bag = s.reservoir === "full"
    ? `<path d="M144 218C123 228 101 232 97 262Q88 315 103 364Q110 385 155 384T207 364Q222 315 213 262C209 232 187 228 166 218Z" fill="#b6e4ee" stroke="#34758d" stroke-width="3"/>
       <path d="M133 239Q111 246 110 267T110 332" stroke="white" stroke-width="7" stroke-linecap="round" fill="none"/>
       <path d="M199 267Q212 368 173 370" stroke="#87c9db" stroke-width="6" fill="none"/>
       <path d="M121 379Q155 384 189 379" fill="none" stroke="#34758d" stroke-width="3"/>`
    : `<path d="M144 218L126 242L141 279L135 320L144 347L125 377Q156 384 184 377L166 344L176 310L167 271L185 238L166 218Z" fill="#b6e4ee" stroke="#34758d" stroke-width="3" stroke-linejoin="round"/>
       <path d="M140 234L154 279L143 322L156 346L142 372M173 237L159 276L164 309L156 346L167 372" stroke="#529bb0" stroke-width="3" fill="none"/>
       <path d="M147 236L157 265M151 314L154 291M155 356L152 372" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/>`;
  return drawing("equipment_setup", 464, 416, description, `
    <g stroke-linejoin="round" stroke-linecap="round">
      <path d="M126 153V182L83 191Q30 195 20 239V260H290V239Q280 195 227 191L184 182V153" fill="#d79e77" stroke="#834f3c" stroke-width="2"/>
      <path d="M20 260V239Q26 203 81 191L110 185Q155 245 200 185L229 191Q284 203 290 239V260" fill="#96cbd3" stroke="#446b7a" stroke-width="2"/>
      <path d="M104 187Q155 258 206 187" stroke="#dcf3f5" stroke-width="7" fill="none"/>
      <path d="M90 86C64 69 69 131 95 129M220 86C246 69 241 131 215 129" fill="#edb991" stroke="#8e5b43" stroke-width="2"/>
      <path d="M89 65C88 24 125 12 155 12S222 24 221 65L216 118Q212 149 174 171Q155 180 136 171Q98 149 94 118Z" fill="#efbf98" stroke="#8e5b43" stroke-width="2.4"/>
      <path d="M90 95Q68 47 99 25Q121 1 169 9Q233 12 222 85L213 99L206 57Q193 51 179 36Q160 56 103 58L97 97Z" fill="#493e40"/>
      <path d="M109 76Q122 68 137 74M173 74Q188 68 201 76" fill="none" stroke="#654237" stroke-width="4"/>
      <path d="M111 88Q124 96 136 88M174 88Q186 96 199 88" fill="none" stroke="#3c3741" stroke-width="3"/>
      <path d="M82 92L109 125M228 92L201 125" stroke="#238277" stroke-width="9"/>
      <path d="M149 107L144 125Q155 132 166 125M137 146Q155 142 173 146" stroke="#995946" stroke-width="3" fill="none"/>
      <path d="M155 94Q169 94 177 105L206 128Q215 143 201 161L183 181H127L109 161Q95 143 104 128L133 105Q141 94 155 94Z" fill="#bcf4ed" fill-opacity=".7" stroke="#247b78" stroke-width="5"/>
      <path d="M127 111Q155 87 183 111" stroke="#5d7786" stroke-width="7" fill="none"/>
      ${[120, 190].map(x => `<circle cx="${x}" cy="141" r="13" fill="#f5fcfe" stroke="#247b78" stroke-width="2"/><circle cx="${x}" cy="141" r="8" fill="#87c9c6"/><circle cx="${x}" cy="141" r="3" fill="#236f72"/>`).join("")}
      <path d="M174 203C302 193 251 398 335 391Q367 391 367 360" fill="none" stroke="#337485" stroke-width="10"/>
      <path d="M174 203C302 193 251 398 335 391Q367 391 367 360" fill="none" stroke="#c4f3ef" stroke-width="5"/>
      ${bag}
      <g stroke="#366b7a" stroke-width="2.5">
        <rect x="135" y="158" width="40" height="28" rx="5" fill="#e3fcfc"/>
        <path d="M145 185H165V196H180V210H166V224H144V210H137V196H145Z" fill="#8ad5d2"/>
        <path d="M138 218H172M140 191H170" stroke-width="5"/>
      </g>
      <path d="M40 160L98 145M68 327H${s.reservoir === "full" ? 96 : 137}" fill="none" stroke="${edge}" stroke-width="2"/>
      ${label(39, 129, "Mask", "面罩")}
      ${label(49, 296, "Reservoir", "储氧袋", 15)}
      <rect x="308" y="52" width="134" height="269" rx="16" fill="#dfebf1" stroke="${edge}" stroke-width="2.5"/>
      <rect x="320" y="62" width="110" height="241" rx="10" fill="#fff"/>
      <rect x="335" y="68" width="42" height="231" rx="16" fill="#c5e5f1" stroke="${edge}" stroke-width="2.5"/>
      <path d="M344 86V281" stroke="#fff" stroke-width="6"/>
      ${marks}
      <circle cx="356" cy="${floatY}" r="11" fill="#243d50" stroke="#142c41" stroke-width="1.6"/>
      <circle cx="352" cy="${floatY - 4}" r="3.5" fill="#a9d9ec"/>
      <text x="415" y="47" text-anchor="middle" font-size="16" font-weight="650">L/min</text>
      <rect x="353" y="319" width="28" height="44" rx="5" fill="#a7c4d5" stroke="${edge}" stroke-width="2.5"/>
      <rect x="332" y="311" width="71" height="34" rx="8" fill="#39807c" stroke="#225959" stroke-width="2.5"/>
      <path d="M347 318V338M357 318V338M367 318V338M377 318V338M387 318V338" stroke="#a8e5d7" stroke-width="3"/>
      ${label(322, 23, "Oxygen flowmeter", "氧气流量计")}
    </g>`);
}

// Sagittal cutaway. The upper airway and the distal tracheal lumen
// remain visible on both sides of the cuff. The pilot uses the same cue.
export function drawValve(s: Valve, bilingual: boolean, description: Description) {
  const label = labels(bilingual);
  const full = s.cuff === "inflated";
  const cuff = full
    ? "M241 230C221 222 199 231 199 254V279C199 302 221 310 241 302ZM283 230C303 222 325 231 325 254V279C325 302 303 310 283 302Z"
    : "M241 230L235 244L239 258L234 273L239 291L241 302ZM283 230L290 244L286 258L291 273L286 291L283 302Z";
  const pilot = full
    ? "M51 293Q58 270 86 270Q114 270 123 293Q114 316 86 316Q58 316 51 293Z"
    : "M51 293L66 288L88 292L109 288L123 293L104 298L84 295L65 298Z";
  return drawing("equipment_setup", 488, 382, description, `
    <g stroke-linecap="round" stroke-linejoin="round">
      <path d="M94 0Q89 38 128 49Q162 57 161 93V277Q161 337 127 382H369V0" fill="#f3d6c3"/>
      <path d="M94 0Q89 38 128 49Q162 57 161 93V277Q161 337 127 382" fill="none" stroke="#9b674b" stroke-width="4"/>
      <path d="M191 0Q192 29 205 50Q199 76 199 100V382H325V100Q325 66 317 49Q332 23 333 0" fill="#fff" stroke="#a96762" stroke-width="3"/>
      ${[83, 111, 195, 223, 251, 279, 307, 335, 363].map(y =>
        `<rect x="180" y="${y}" width="19" height="18" rx="6" fill="#edb29b" stroke="#ad7160" stroke-width="2"/>`).join("")}
      <path d="M202 34L247 49L204 59M320 34L277 49L320 59" fill="#dc9d8a" stroke="#a86759" stroke-width="2"/>
      <path d="M73 155H189Q262 155 262 226V342" stroke="${edge}" stroke-width="46" stroke-linecap="butt" fill="none"/>
      <path d="M73 155H189Q262 155 262 226V342" stroke="#c0e1ee" stroke-width="40" stroke-linecap="butt" fill="none"/>
      <path d="M73 155H189Q262 155 262 226V342" stroke="#fff" stroke-width="25" stroke-linecap="butt" fill="none"/>
      <path d="M240 343H284" stroke="${edge}" stroke-width="3"/>
      <path d="M250 343H274" stroke="white" stroke-width="8"/>
      <rect x="130" y="109" width="21" height="92" rx="8" fill="#9bc4d9" stroke="${edge}" stroke-width="3"/>
      <rect x="105" y="129" width="25" height="52" rx="4" fill="#e0f1f7" stroke="${edge}" stroke-width="2.5"/>
      <rect x="44" y="120" width="63" height="70" rx="12" fill="#89d6cb" stroke="#225d65" stroke-width="3"/>
      <path d="M45 137H104V173H45" fill="#e6fcf7" stroke="#225d65" stroke-width="2"/>
      <path d="M45 127V183M72 137V172" stroke="#256766" stroke-width="6"/>
      <circle cx="72" cy="155" r="6" fill="#397277"/>
      <path d="M242 252V225Q238 170 185 170H119C93 186 166 288 120 293" fill="none" stroke="#305884" stroke-width="4"/>
      <path d="${cuff}" fill="#7cb8e8" stroke="#275a8b" stroke-width="2.5"/>
      <path d="${pilot}" fill="#7cb8e8" stroke="#275a8b" stroke-width="2.5"/>
      <rect x="28" y="284" width="23" height="18" rx="3" fill="#d0e2ec" stroke="${edge}" stroke-width="2.4"/>
      <path d="M28 286V300" stroke-width="5" stroke="${edge}"/>
      <g fill="none" stroke="${ink}" stroke-width="1.8">
        <path d="M65 92V118M88 332V${full ? 317 : 300}M388 265H${full ? 310 : 287}M379 164H285L253 184M378 83H309"/>
      </g>
      ${label(68, 68, "One-way valve", "单向发声阀", 15)}
      ${label(86, 353, "Pilot balloon", "指示气囊")}
      ${label(423, 83, "Trachea", "气管")}
      ${label(421, 164, "Tube", "套管")}
      ${label(420, 265, "Cuff", "套囊")}
    </g>`);
}
