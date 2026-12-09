// BL-07 U088: name the two dropdowns’ response content in P4 feedback.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "opus_psi_caregiver_2026_06_10_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["caseStudy", "questions", { id: "opus_psi_caregiver_2026_06_10_01d" }, "rationale", "correct", "en"],
    before: "The therapeutic sequence is to first validate the caregiver's feelings with empathy before offering reframing or solutions. Option 1b uses reflective listening and empathic acknowledgment without dismissing the guilt or rushing to fix the problem. After feelings are validated, option 2a gently reframes help-seeking as a means to sustain caregiving — addressing the guilt directly while respecting Mrs. Chen's autonomy and devotion.",
    after: "Acknowledge Mrs. Chen's feelings with empathy before reframing the situation or discussing solutions. Recognizing the toll of caring for her husband reflects and validates her feelings without dismissing her guilt or rushing to solve the problem. After her feelings are acknowledged, framing acceptance of support as an act of strength helps her see seeking help as a way to sustain caregiving. This addresses her guilt while respecting her autonomy and commitment to her husband.",
  }),
  setValue({
    id: ID,
    path: ["caseStudy", "questions", { id: "opus_psi_caregiver_2026_06_10_01d" }, "rationale", "correct", "zh"],
    before: "治疗性沟通的顺序是先以共情方式认可照护者的感受，然后再提供重新框架或解决方案。选项1b运用了反映性倾听和共情认可，未否定内疚感或急于解决问题。在感受被认可后，选项2a温和地将寻求帮助重新定义为维持照护能力的方式——直接回应内疚感同时尊重陈女士的自主性和奉献精神。",
    after: "先以共情回应认可陈女士的感受，再引导她从不同角度看待处境或讨论解决办法。指出照护给她带来的压力，能反映并认可她的感受，既没有否定她的内疚，也没有急于解决问题。她的感受得到认可后，把接受支持看作力量的表现，能帮助她把求助理解为长期维持照护的一种方式。这既回应了她的内疚，也尊重她的自主性和对丈夫的关爱。",
  }),
  setValue({
    id: ID,
    path: ["caseStudy", "questions", { id: "opus_psi_caregiver_2026_06_10_01d" }, "rationale", "byChoice", { refId: "1" }, "en"],
    before: "Option 1a dismisses Mrs. Chen's guilt with false reassurance ('you shouldn't feel guilty') — a non-therapeutic technique that invalidates her emotional experience. Option 1b is correct: it reflects the emotional content of her message and validates the difficulty of her situation without judgment. Option 1c jumps to problem-solving before acknowledging feelings, which can feel dismissive. Option 1d generalizes her experience ('many caregivers') and immediately offers material solutions, bypassing emotional processing.",
    after: "Telling Mrs. Chen she shouldn't feel guilty dismisses her guilt with false reassurance, invalidating her emotional experience. Acknowledging the toll that caregiving is taking on her reflects her feelings and validates the difficulty of her situation without judgment. Asking whether accepting help would make her husband safer jumps to problem-solving before acknowledging her feelings, which can feel dismissive. Telling her that many caregivers feel the same and immediately offering respite-service brochures generalizes her experience and bypasses emotional processing.",
  }),
  setValue({
    id: ID,
    path: ["caseStudy", "questions", { id: "opus_psi_caregiver_2026_06_10_01d" }, "rationale", "byChoice", { refId: "1" }, "zh"],
    before: "选项1a以虚假保证否定了陈女士的内疚（「您不应该有负疚感」）——是一种非治疗性技巧，使她的情感体验不被认可。选项1b正确：反映了她话语中的情感内容并认可其处境的艰难，不带评判。选项1c在认可感受前就跳到解决问题，可能让人感到被忽视。选项1d泛化她的经历（「很多照护者」）并立即提供物质解决方案，跳过了情感处理过程。",
    after: "告诉陈女士她不应该感到内疚，是用虚假保证来否定她的内疚，没有认可她的感受。承认照护给她带来的负担，能反映她的感受，并在不加评判的情况下认可她的处境有多艰难。询问接受帮助是否能让丈夫更安全，是在认可她的感受之前就急于解决问题，可能让她觉得被忽视。告诉她许多照护者都有同感，并立即提供喘息服务宣传册，笼统看待了她的经历，也跳过了处理情绪的过程。",
  }),
  setValue({
    id: ID,
    path: ["caseStudy", "questions", { id: "opus_psi_caregiver_2026_06_10_01d" }, "rationale", "byChoice", { refId: "2" }, "en"],
    before: "Option 2a is correct: after validation, therapeutic reframing helps Mrs. Chen view accepting help not as personal failure but as a protective strategy for both herself and her husband. Option 2b avoids the emotional topic — a non-therapeutic blocking technique. Option 2c gives directive advice that may increase guilt and does not respect family dynamics. Option 2d uses coercion and threat, which is non-therapeutic and factually inappropriate — Mrs. Chen is not neglecting her husband.",
    after: "After acknowledging Mrs. Chen's feelings, framing acceptance of support as an act of strength helps her see it as a way to protect herself and her husband instead of a personal failure. Changing the subject to her husband's medication schedule avoids the emotional topic and blocks discussion. Telling her to insist on more frequent visits from her daughter gives directive advice that may increase her guilt and disregards family dynamics. Threatening to report her for neglect is coercive and inappropriate. The case does not indicate that she is neglecting her husband.",
  }),
  setValue({
    id: ID,
    path: ["caseStudy", "questions", { id: "opus_psi_caregiver_2026_06_10_01d" }, "rationale", "byChoice", { refId: "2" }, "zh"],
    before: "选项2a正确：在认可感受后，治疗性重新框架帮助陈女士将接受帮助看作保护自己和丈夫的策略而非个人失败。选项2b回避情感话题——属于非治疗性阻断技巧。选项2c给出指令性建议，可能加重内疚且不尊重家庭动态。选项2d使用胁迫和威胁，属于非治疗性沟通且事实上不恰当——陈女士并没有疏忽照护丈夫。",
    after: "认可陈女士的感受后，把接受支持看作力量的表现，可以帮助她把接受帮助视为保护自己和丈夫的一种方式，而非个人失败。转而讨论丈夫的用药安排，会回避她的感受，阻碍交流。让她坚持要求女儿更常探望，是指令性建议，可能加重她的内疚，也没有顾及家庭关系。以疏忽照护为由威胁上报属于胁迫，并不恰当。病例资料没有显示她疏忽照护丈夫。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
