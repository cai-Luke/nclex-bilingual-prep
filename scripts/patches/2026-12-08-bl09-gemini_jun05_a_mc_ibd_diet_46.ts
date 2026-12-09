// BL-09 U070. Distinguish uncooked from fresh fruit and use avoidance wording for the food restriction.
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "gemini_jun05_a_mc_ibd_diet_46";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["options", 2, "zh"],
    before: "包含新鲜水果和坚果的普通饮食。",
    after: "包含未经烹煮的水果和坚果的普通饮食。",
  }),
  setValue({
    id: ID,
    path: ["rationale", "byChoice", 3, "zh"],
    before: "新鲜水果和坚果含有坚硬的纤维和种子，会刺激结肠发炎的粘膜衬里。",
    after: "未经烹煮的水果和坚果含有粗硬的纤维和种子，会刺激发炎的结肠黏膜。",
  }),
  setValue({
    id: ID,
    path: ["rationale", "correct", "zh"],
    before: "溃疡性结肠炎急性发作期，肠道有炎症且蠕动亢进。患者需要低渣（低纤维）饮食，以最大程度减少肠道刺激、减少粪便体积并促进愈合。为解决因蛋白质丢失和吸收不良引起的营养不良和肌肉萎缩，高蛋白、高热量饮食是必不可少的。在发作期，禁食高纤维食物（如新鲜水果、坚果和生蔬菜），因为它们会加重症状。",
    after: "溃疡性结肠炎急性发作期，肠道有炎症且蠕动亢进。患者需要低渣（低纤维）饮食，以最大程度减少肠道刺激、减少粪便体积并促进愈合。为解决因蛋白质丢失和吸收不良引起的营养不良和肌肉萎缩，高蛋白、高热量饮食是必不可少的。发作期应避免高纤维食物（如未经烹煮的水果、坚果和生蔬菜），因为这些食物会加重症状。",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
