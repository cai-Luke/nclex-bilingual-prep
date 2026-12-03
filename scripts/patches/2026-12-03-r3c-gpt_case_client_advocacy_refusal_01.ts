import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const id = "gpt_case_client_advocacy_refusal_01";

export const ops: PatchOp[] = [
  setValue({
    id,
    path: ["caseStudy","questions",{"id":"gpt_case_client_advocacy_refusal_01_q3"},"options",{"id":"A"},"zh"],
    before: "维护 Ellison 太太知情、自愿拒绝置管的决定，避免家属施压或医师的犹豫使其意愿得不到尊重。",
    after: "维护埃利森太太知情、自愿拒绝置管的决定，避免家属施压或医师的犹豫使其意愿得不到尊重。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runPatch(ops);
}
