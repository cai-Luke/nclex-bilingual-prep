import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_hipaa_disclosure_breach_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_hipaa_disclosure_breach_01_q6"},"options",{"id":"q6_d"},"en"],
    before: "The student's photo was deleted and reported for investigation of possible cloud syncing, and the nursing program was notified.",
    after: "The student's photo and device were secured pending direction, and the incident was reported with the instructor involved so possible cloud syncing could be investigated.",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_hipaa_disclosure_breach_01_q6"},"options",{"id":"q6_d"},"zh"],
    before: "护生照片已删除，并已上报调查可能的云端同步；护理项目也已获通知。",
    after: "护生拍摄的照片和设备已妥善保管，等待进一步指示。事件已在指导老师参与下上报，以便调查照片是否已同步到云端。",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_hipaa_disclosure_breach_01_q6"},"rationale","byChoice",{"refId":"q6_d"},"en"],
    before: "Deletion plus reporting addresses both immediate containment and the unresolved risk of transmission or cloud storage.",
    after: "Securing the photo and device limits further sharing. Reporting the incident allows the privacy team to investigate possible cloud syncing.",
  }),
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_hipaa_disclosure_breach_01_q6"},"rationale","byChoice",{"refId":"q6_d"},"zh"],
    before: "删除并上报同时处理了即时控制和可能传输/云端储存的未决风险。",
    after: "妥善保管照片和设备有助于防止进一步分享。上报后，隐私管理人员可以调查照片是否已同步到云端。",
  }),
  setValue({
    id,
    path: ["rationale","correct","en"],
    before: "This case tests real-time recognition and response to multiple privacy problems. The nurse must identify unauthorized access, unverified external requests, identifiable images on personal devices, and verbal disclosures without reasonable safeguards. The priority completed exposure is RN Casey's curiosity-based EHR access, which requires immediate containment and formal breach-response reporting. Appropriate management includes refusing unauthorized disclosure, redirecting records requests to HIM, deleting and reporting the student photo, moving report to a private area, notifying the charge nurse and Privacy Officer, preserving audit evidence, and keeping incident reports out of the medical record.",
    after: "This case tests real-time recognition and response to multiple privacy problems. The nurse must identify unauthorized access, unverified external requests, identifiable images on personal devices, and verbal disclosures without reasonable safeguards. The priority completed exposure is RN Casey's curiosity-based EHR access, which requires immediate containment and formal breach-response reporting. Appropriate management includes refusing unauthorized disclosure, redirecting records requests to HIM, securing the student's photo and device and reporting the incident, moving report to a private area, notifying the charge nurse and Privacy Officer, preserving audit evidence, and keeping incident reports out of the medical record.",
  }),
  setValue({
    id,
    path: ["rationale","correct","zh"],
    before: "本病例考查护士对多起隐私问题的实时识别和处理。护士必须识别未经授权访问、未核实的外部请求、个人设备上的可识别照片，以及未采取合理保护措施的口头披露。最优先且已发生的暴露是Casey护士因好奇访问电子病历，需要立即控制并正式上报。适当处理包括拒绝未授权披露、将病历请求转给HIM、删除并上报护生照片、将交班移到私密区域、通知 charge nurse 和隐私官、保留审计证据，并且不要把事件报告写入病历。",
    after: "本病例考查护士对多起隐私问题的实时识别和处理。护士必须识别未经授权访问、未核实的外部请求、个人设备上的可识别照片，以及未采取合理保护措施的口头披露。最优先且已发生的暴露是Casey护士因好奇访问电子病历，需要立即控制并正式上报。适当处理包括拒绝未授权披露、将病历请求转给HIM、妥善保管护生拍摄的照片和设备并上报事件、将交班移到私密区域、通知 charge nurse 和隐私官、保留审计证据，并且不要把事件报告写入病历。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
