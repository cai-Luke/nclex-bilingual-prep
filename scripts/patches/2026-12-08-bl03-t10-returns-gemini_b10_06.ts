/**
 * BL-03 (R3 T10 return-1) U059: gemini_b10_06 (banks/gemini-canonical.json). KEY CHANGE.
 * Reuses the round-1 byChoice/0 (A) ops from commit f165034 (2026-12-04-r3k-gemini_b10_06.ts,
 * Claude-authored, checked by a Codex checker in R3-R T10) unchanged. Extends the round-1 key from
 * [A,B,D,E] to [A,B,C,D,E]: wrist and finger flexion (option C) is a documented feature of decerebrate
 * posturing (Cleveland Clinic; StatPearls NBK547687 Figure 1). Aligns byChoice/2 (C) with options/3 and
 * updates the sibling rationale/correct so the general explanation names every keyed finding.
 * Producer: Claude Code (Opus 5.5) Team A producer subagent. Reviewer: pending Team B (Codex).
 * P15 declarative field-path setValue ops; before values read from origin/main ab89009.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_b10_06";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["correct"],
    before: ["B","D","E"],
    after: ["A","B","C","D","E"],
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","en"],
    before: "Decerebrate posturing (extensor posturing) involves rigid extension of the arms and legs, pronation of the forearms, and plantar flexion. It indicates more severe brainstem damage than decorticate posturing.",
    after: "Decerebrate posturing (extensor posturing) involves rigid extension of the arms with the shoulders adducted and internally rotated, pronation of the forearms, flexion of the wrists and fingers, and extension of the legs with plantar flexion. It indicates more severe brainstem damage than decorticate posturing.",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","zh"],
    before: "去大脑强直（伸肌强直）包括手臂和腿部的僵硬伸展、前臂旋前和足跖屈。它表明比去皮质强直更严重的脑干损伤。",
    after: "去大脑强直（伸肌强直）包括手臂僵硬伸展且肩部内收内旋、前臂旋前、腕部和手指屈曲，以及腿部伸展伴足跖屈。它表明比去皮质强直更严重的脑干损伤。",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",0,"en"],
    before: "Characteristic of decorticate posturing.",
    after: "Characteristic of decerebrate posturing: the shoulders are adducted and internally rotated as the arms extend. Arm adduction also occurs in decorticate posturing.",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",0,"zh"],
    before: "去皮质强直的特征。",
    after: "去大脑强直的特征：手臂伸展时肩部内收并内旋。手臂内收也见于去皮质强直。",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",2,"en"],
    before: "Characteristic of decorticate posturing.",
    after: "Characteristic of decerebrate posturing: the wrists and fingers flex while the elbows extend and the forearms pronate. Wrist and finger flexion also occurs in decorticate posturing.",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",2,"zh"],
    before: "去皮质强直的特征。",
    after: "去大脑强直的特征：肘部伸展、前臂旋前时，腕部和手指屈曲。腕部和手指屈曲也见于去皮质强直。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
