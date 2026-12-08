/**
 * BL-01 (backlog refresh 2026-12-08), U005 second return: claude_cs_jun06_adult_immunization_hpm_01
 * (banks/hard-cases-canonical.json). Clinical repair, declarative field-path patch.
 *
 * Reuses the R3-R T05 return-1 candidate (commit 02f3087,
 * scripts/patches/2026-12-02-r3k-claude_cs_jun06_adult_immunization_hpm_01.ts, Claude Opus producer seat),
 * which never landed on main. All four of its ops are kept:
 *   - rationale.correct.{en,zh}: pneumococcal age 65 -> 50 (ACIP 2024; agrees with part 1).
 *   - rationale.correct.{en,zh}: live-vaccine immunosuppression clause narrowed to severe
 *     immunosuppression, such as during cancer chemotherapy.
 *   - part_3 option D {en,zh}: names the vaccine as Tdap with its three components.
 * The only change from return-1 (owner disposition 2026-12-05): the pregnancy clause becomes
 * "generally contraindicated in pregnancy" (zh 妊娠期一般禁用), because CDC treats some live vaccines
 * (yellow fever) as a precaution in pregnancy. The immunosuppression clause keeps its full force by
 * taking its own verb ("and are contraindicated in severe immunosuppression ..."), so "generally"
 * does not scope over it.
 *
 * Declared surface: rationale.correct.{en,zh}; caseStudy.questions[part_3].options[D].{en,zh}.
 * Key, option IDs/order and every other field unchanged. `before` values read from origin/main ab89009.
 *
 * Run: npx tsx scripts/patches/2026-12-08-bl01-claude_cs_jun06_adult_immunization_hpm_01.ts \
 *   --in banks/hard-cases-canonical.json --out banks/hard-cases-canonical.json --allow-canonical \
 *   --reason "BL-01 U005 live-vaccine pregnancy clause + return-1 repairs"
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "claude_cs_jun06_adult_immunization_hpm_01";

export const ops: PatchOp[] = [
  setValue({ id: ID, path: ["rationale","correct","en"],
    before: "Health promotion for an older adult integrates age- and interval-based immunization (annual influenza, pneumococcal at 65, recombinant zoster at 50, Td/Tdap every 10 years), evidence-based screening (colorectal cancer from 45 to 75 regardless of how well the client feels), and recognition that live vaccines are contraindicated in pregnancy and immunosuppression. Glycemic control further reduces this diabetic client's long-term risk.",
    after: "Health promotion for an older adult integrates age- and interval-based immunization (annual influenza, pneumococcal at 50, recombinant zoster at 50, Td/Tdap every 10 years), evidence-based screening (colorectal cancer from 45 to 75 regardless of how well the client feels), and recognition that live vaccines are generally contraindicated in pregnancy and are contraindicated in severe immunosuppression, such as during cancer chemotherapy. Glycemic control further reduces this diabetic client's long-term risk.",
    note: "R3F-0060 pneumococcal >=50 (ACIP 2024); return-1 severe-immunosuppression qualifier; BL-01 pregnancy clause 'generally contraindicated' (CDC: yellow fever is a pregnancy precaution)." }),
  setValue({ id: ID, path: ["rationale","correct","zh"],
    before: "针对老年人的健康促进需综合考虑:基于年龄和间隔的免疫接种(流感每年、肺炎球菌65岁、重组带状疱疹50岁、Td/Tdap每10年);循证筛查(结直肠癌45至75岁,无论自觉是否健康);以及认识到活疫苗在妊娠和免疫抑制者中禁用。控制血糖可进一步降低这位糖尿病患者的长期风险。",
    after: "针对老年人的健康促进需综合考虑:基于年龄和间隔的免疫接种(流感每年、肺炎球菌50岁、重组带状疱疹50岁、Td/Tdap每10年);循证筛查(结直肠癌45至75岁,无论自觉是否健康);以及认识到活疫苗在妊娠期一般禁用,在严重免疫抑制(如正在接受癌症化疗)者中禁用。控制血糖可进一步降低这位糖尿病患者的长期风险。",
    note: "zh sibling of the same three corrections; ASCII comma matches the string's existing punctuation." }),
  setValue({ id: ID, path: ["caseStudy","questions",{"id":"claude_cs_jun06_adult_immunization_hpm_01_part_3"},"options",{"id":"D"},"en"],
    before: "The tetanus (Tdap) vaccine should be avoided",
    after: "The Tdap (tetanus, diphtheria, and pertussis) vaccine should be avoided",
    note: "R3F-0061: names the vaccine as Tdap with its three components instead of 'the tetanus vaccine'." }),
  setValue({ id: ID, path: ["caseStudy","questions",{"id":"claude_cs_jun06_adult_immunization_hpm_01_part_3"},"options",{"id":"D"},"zh"],
    before: "应避免接种破伤风(Tdap)疫苗",
    after: "应避免接种百白破成人型疫苗(Tdap)",
    note: "R3F-0061: zh uses the item's own name for Tdap (exhibit and part 3 rationale)." }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
