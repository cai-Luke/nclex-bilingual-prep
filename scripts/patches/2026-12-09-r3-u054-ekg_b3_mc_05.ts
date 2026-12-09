/** U054 (R3F-0198): Make rhythm identification depend on the corrected tracing. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "ekg_b3_mc_05";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["stem", "en"],
    before: "A client's cardiac monitor display is shown below. The nurse notes that the PR intervals of conducted beats are identical and normal, but there are intermittent P waves that fail to conduct to the ventricles. Which rhythm is demonstrated?",
    after: "The nurse reviews a client's cardiac monitor tracing. Which rhythm is shown?",
  }),
  setValue({
    id: ID,
    path: ["stem", "zh"],
    before: "患者的心电监护仪显示如下。护士注意到下传搏动的PR间期相同且正常，但有间歇性P波未能下传到心室。显示的是哪种心律？",
    after: "护士查看一名患者的心电监护条图。图中显示的是哪种心律？",
  }),
  setValue({
    id: ID,
    path: ["visual", "caption", "en"],
    before: "ECG demonstrating non-conducted P waves with constant PR interval",
    after: "Cardiac monitor rhythm strip",
  }),
  setValue({
    id: ID,
    path: ["visual", "caption", "zh"],
    before: "显示非下传P波且PR间期恒定的心电图",
    after: "心电监护心律条图",
  }),
  setValue({
    id: ID,
    path: ["rationale", "byChoice", { refId: "C" }, "en"],
    before: "Correct. Constant PR intervals prior to a sudden blocked/dropped QRS complex is diagnostic of Second-Degree Mobitz II.",
    after: "The P waves occur at regular intervals, but some are not followed by a QRS complex. The PR intervals of the conducted beats are the same before and after the pause, consistent with second-degree AV block Mobitz II.",
  }),
  setValue({
    id: ID,
    path: ["rationale", "byChoice", { refId: "C" }, "zh"],
    before: "正确。突然阻塞/脱落QRS波群前PR间期恒定是二度莫氏II型的诊断特征。",
    after: "P波按固定间隔出现，但部分P波后没有QRS波群。间歇前后下传搏动的PR间期相同，符合二度房室传导阻滞莫氏II型。",
  }),
  setValue({
    id: ID,
    path: ["testTakingStrategy", "en"],
    before: "Contrast Mobitz I and Mobitz II. Look at the PR interval of the beats before the drop: if they are identical/constant, it is Mobitz II. If they are progressively lengthening, it is Mobitz I. Since the stem states they are 'identical', select Mobitz II.",
    after: "On the strip, follow the evenly spaced P waves and find one without a following QRS complex. Compare the PR intervals of conducted beats before and after the pause. A fixed PR interval across the pause supports Mobitz II. Progressive PR lengthening followed by a shorter PR interval after the pause supports Mobitz I.",
  }),
  setValue({
    id: ID,
    path: ["testTakingStrategy", "zh"],
    before: "对比莫氏I型和莫氏II型。看脱落前搏动的PR间期：如果它们相同/恒定，则是莫氏II型。如果它们进行性延长，则是莫氏I型。由于题干指出它们是“相同”的，选择莫氏II型。",
    after: "沿着条图上等间距的P波，找出一个后面没有QRS波群的P波。比较间歇前后下传搏动的PR间期。间歇前后PR间期恒定支持莫氏II型。PR间期进行性延长、间歇后缩短则支持莫氏I型。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
