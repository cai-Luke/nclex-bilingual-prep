/** BL-10 U055: Require the learner to compare atrial and ventricular activity on the strip. Align the post-answer explanation with the rendered evidence. */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "ekg_b3_mc_07";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["stem", "en"],
    before: "A client's monitor demonstrates a ventricular rate of 35 beats per minute with wide QRS complexes, and a regular atrial rate of 80 beats per minute. P waves and QRS complexes occur regularly but have no temporal relationship to each other, resulting in variable PR intervals. How should the nurse classify this rhythm?",
    after: "The nurse reviews the rhythm strip from a client's cardiac monitor. How should the nurse classify this rhythm?",
  }),
  setValue({
    id: ID,
    path: ["stem", "zh"],
    before: "患者的监护仪显示心室率为每分钟35次伴宽QRS波群，且规整的心房率为每分钟80次。P波和QRS波群整齐出现，但彼此之间没有时间关系，导致PR间期多变。护士应如何分类此心律？",
    after: "护士查看患者心电监护仪记录的心律条图。护士应如何判断图中的心律？",
  }),
  setValue({
    id: ID,
    path: ["rationale", "byChoice", 1, "en"],
    before: "Correct. Complete dissociation between P waves (rate 80) and QRS complexes (rate 35) is the hallmark of a third-degree AV block.",
    after: "Correct. The P waves and the slower QRS complexes follow independent rhythms. No atrial impulses conduct to the ventricles in third-degree AV block.",
  }),
  setValue({
    id: ID,
    path: ["rationale", "byChoice", 1, "zh"],
    before: "正确。P波（心率80）与QRS波群（心率35）的完全分离是三度房室传导阻滞的标志。",
    after: "正确。P波与频率较慢的QRS波群各自保持独立的节律。三度房室传导阻滞时，没有心房冲动下传至心室。",
  }),
  setValue({
    id: ID,
    path: ["testTakingStrategy", "en"],
    before: "Compare the atrial and ventricular activity in the stem: P waves and QRS complexes each keep their own regular rate, the ventricular rate is the slower of the two, and the PR interval varies because no P wave is conducted to the ventricles. Failure of every P wave to conduct is the defining feature of third-degree (complete) AV block. Do not rely on the term 'AV dissociation' alone, because AV dissociation also occurs with junctional or ventricular rhythms.",
    after: "Compare the atrial and ventricular activity on the strip: P waves and QRS complexes each keep their own regular rate, the ventricular rate is the slower of the two, and the PR interval varies because no P wave is conducted to the ventricles. Failure of every P wave to conduct is the defining feature of third-degree (complete) AV block. Do not rely on the term 'AV dissociation' alone, because AV dissociation also occurs with junctional or ventricular rhythms.",
  }),
  setValue({
    id: ID,
    path: ["testTakingStrategy", "zh"],
    before: "比较题干中心房与心室的活动：P波和QRS波群各自保持规整的频率，心室率较慢，且由于没有任何P波下传至心室，PR间期多变。每个P波均不能下传是三度（完全性）房室传导阻滞的决定性特征。不要仅凭“房室分离”一词作判断，因为交界性或室性心律也可出现房室分离。",
    after: "比较心律条图中心房与心室的活动：P波和QRS波群各自保持规整的频率，心室率较慢，且由于没有任何P波下传至心室，PR间期多变。每个P波均不能下传是三度（完全性）房室传导阻滞的决定性特征。不要仅凭“房室分离”一词作判断，因为交界性或室性心律也可出现房室分离。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
