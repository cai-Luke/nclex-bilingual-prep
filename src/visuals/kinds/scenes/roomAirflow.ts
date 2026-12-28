import { drawing, edge, ink, labels } from "../../primitives/picture";
import { fmt } from "../../primitives/graphPaper";
import type { RoomAirflow, Flow } from "../clinical_scene";

export function describeAirflow({ roomA, roomB }: RoomAirflow) {
  const track = (d: Flow) => d === "in"
    ? "start in the hall, pass under the door and end on the room side"
    : "start in the room, pass under the door and end in the hall";
  const trackZh = (d: Flow) => d === "in"
    ? "从走廊出发，经过门下，最后到达病房内"
    : "从病房内出发，经过门下，最后到达走廊";
  return {
    en: `Side views of two closed doors with the gaps magnified. Hall on the left, bed on the right. Over two seconds the three tracers at A ${track(roomA)}. At B they ${track(roomB)}.`,
    zh: `从侧面看两扇关着的门，门下的缝隙已放大。左边是走廊，右边是病床。两秒内，A 病房的三个示踪粒子${trackZh(roomA)}。B 病房的三个示踪粒子${trackZh(roomB)}。`,
  };
}

// Shapes identify the same three tracers in playback and in each still.
// Translate the whole group so order and spacing never change. The reset
// between passes is instantaneous, with a short hold at each end.
const tracers = `<circle cx="-25" r="9" fill="#145ba2" stroke="#fff" stroke-width="2"/>
  <path d="M0 -11L11 0L0 11L-11 0Z" fill="#713e8d" stroke="#fff" stroke-width="2"/>
  <rect x="17" y="-8" width="16" height="16" rx="2" fill="#08756a" stroke="#fff" stroke-width="2"/>`;

function particles(flow: Flow, time?: number, miniature = false) {
  const shift = flow === "in" ? 115 : -115;
  const from = 210 - shift, to = 210 + shift;
  const phase = time === undefined ? 0 : Math.min(2, time % 2.6);
  return `<g transform="translate(${fmt(from + shift * phase)} 0)">
    ${time === undefined ? `<animateTransform attributeName="transform" type="translate" values="${from} 0;${to} 0;${to} 0" keyTimes="0;0.76923077;1" dur="2.6s" repeatCount="indefinite"/>` : ""}
    ${miniature ? `<g transform="scale(1.75 1)">${tracers}</g>` : tracers}
  </g>`;
}

const bed = `<g stroke="${edge}" stroke-width="3" stroke-linejoin="round">
    <path d="M269 23H391V38H269Z" fill="#b8d4de"/>
    <path d="M274 22V14Q275 8 281 8H348Q356 8 357 16V23Z" fill="#7fbac1"/>
    <rect x="355" y="7" width="33" height="16" rx="7" fill="#fff"/>
    <path d="M268 5V38H392V-3M284 38V48M376 38V48" fill="none" stroke-width="5" stroke-linecap="round"/>
    <circle cx="284" cy="51" r="5" fill="#fff"/><circle cx="376" cy="51" r="5" fill="#fff"/>
  </g>`;

export function drawAirflow(s: RoomAirflow, bilingual: boolean, time?: number) {
  const label = labels(bilingual);
  const room = (id: string, flow: Flow) => `
    <rect x="6" y="4" width="408" height="176" rx="10" fill="#fff" stroke="#98afbc" stroke-width="2"/>
    <path d="M8 115H412V170H8Z" fill="#e1eff3"/>
    <path d="M8 169H412" stroke="${edge}" stroke-width="4"/>
    <g stroke="${edge}" stroke-linejoin="round">
      <path d="M199 5H221V119H199Z" fill="#b6cbd4" stroke-width="3"/>
      <path d="M186 62H233" stroke-width="5"/>
      <circle cx="185" cy="62" r="6" fill="#7899aa"/><circle cx="235" cy="62" r="6" fill="#7899aa"/>
      <path d="M9 86H155V93H9M35 93V104M129 93V104" fill="#b6cbd4" stroke-width="3"/>
    </g>
    ${label(96, 35, "Hall", "走廊", 20)}${label(324, 35, "Room " + id, id + " 病房", 20)}
    <g transform="translate(0 59)">${bed}</g>
    <svg y="121" width="420" height="46">
      <g transform="translate(0 23)">${particles(flow, time)}</g>
    </svg>`;
  return drawing("clinical_scene", 420, 382, describeAirflow(s), `
    <g transform="translate(0 3)">${room("A", s.roomA)}</g>
    <g transform="translate(0 195)">${room("B", s.roomB)}</g>`);
}

// Each column is a time point, each row repeats the same hall/door/bed
// geometry. The middle still puts the diamond exactly under the door.
export function airflowFrames(s: RoomAirflow, bilingual: boolean) {
  const label = labels(bilingual);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 472 226" aria-hidden="true" fill="${ink}" font-family="system-ui, sans-serif">
    <rect width="472" height="226" fill="#f1f7fb" rx="8"/>
    ${[0, 1, 2].map(t => `<g transform="translate(${37 + 144 * t} 0)">
      ${label(69, 26, t + " s", t + " 秒", 20)}
      ${[s.roomA, s.roomB].map((flow, i) => `<g transform="translate(0 ${50 + i * 88})">
        ${t === 0 ? `<text x="-20" y="51" text-anchor="middle" font-size="24" font-weight="700">${i ? "B" : "A"}</text>` : ""}
        <rect x="1" width="136" height="78" rx="5" stroke="#98afbc" stroke-width="2" fill="#fff"/>
        <path d="M2 43H136V75H2Z" fill="#e1eff3"/>
        <path d="M2 28H49M10 28V34M41 28V34" stroke="${edge}" stroke-width="3"/>
        <g transform="translate(-14 15) scale(.355)">${bed}</g>
        <path d="M64 1H74V41H64Z" fill="#b6cbd4" stroke="${edge}" stroke-width="2.4"/>
        <path d="M58 22H80" stroke="${edge}" stroke-linecap="round" stroke-width="4"/>
        <g transform="translate(-8.7 59) scale(.37 .65)">${particles(flow, t, true)}</g>
      </g>`).join("")}
    </g>`).join("")}
  </svg>`;
}
