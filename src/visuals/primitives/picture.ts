import type { VisualError } from "../registry";
import { escapeXml } from "./escapeXml";
import { fmt } from "./graphPaper";

export type Caption = { caption?: { en: string; zh?: string } };
export type Description = { en: string; zh: string };

const record = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);
const text = (value: unknown) => typeof value === "string" && !!value.trim();

export function checkCaption({ caption }: Caption): VisualError[] {
  if (caption === undefined) return [];
  return record(caption) && text(caption.en) && (caption.zh === undefined || text(caption.zh))
    ? []
    : [{ path: "caption", code: "bad_caption", message: "requires English and a non-empty translation if supplied" }];
}

// The expected object is independently authored, never used to draw the
// picture or shown to the learner. Require every cue and reject stale ones.
export function checkPicture(question: unknown, cues: Record<string, unknown>): VisualError[] {
  const meta = record(question) && record(question.meta) ? question.meta : {};
  const errors: VisualError[] = [];
  if (!text(meta.visual_justification)) {
    errors.push({ path: "meta.visual_justification", code: "missing_justification", message: "explain why the picture is necessary" });
  }
  const expected = meta.expected;
  if (!record(expected)) {
    errors.push({ path: "meta.expected", code: "missing_expected", message: "declare the pictured state" });
  } else {
    for (const key of new Set([...Object.keys(cues), ...Object.keys(expected)])) {
      if (!Object.prototype.hasOwnProperty.call(cues, key) || expected[key] !== cues[key]) {
        errors.push({ path: `meta.expected.${key}`, code: "picture_mismatch", message: "does not match the picture" });
      }
    }
  }
  return errors;
}

export const ink = "#193b50";
export const edge = "#456579";

export function drawing(kind: "equipment_setup" | "fundal_position" | "clinical_scene", width: number, height: number, description: Description, content: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" data-kind="${kind}" role="img" lang="en" aria-label="${escapeXml(description.en)}" fill="${ink}" font-family="system-ui, sans-serif">
    ${content}
  </svg>`;
}

export const labels = (bilingual: boolean) => (x: number, y: number, en: string, zh: string, size = 16) =>
  `<g transform="translate(${fmt(x)} ${fmt(y)})" text-anchor="middle" font-size="${size}" font-weight="650">
    <text y="${bilingual ? -3 : 5}">${escapeXml(en)}</text>
    ${bilingual ? `<text y="16" lang="zh-Hans">${escapeXml(zh)}</text>` : ""}
  </g>`;
