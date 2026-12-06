/**
 * R3-R T10 U050: class K repair for dev_pca_lockout_max_demands_01 (banks/device-canonical.json).
 * Producer: Claude Opus 5.5 (claude-opus-5-5), OPUS_PRODUCES route per CT-5(f). Checker: Codex gpt-6.2-astra high.
 * Declared surface (CT-8): scratch/repair-r3-2026-12-02/R3-R/T10/producer/U050/DECLARED-SURFACE.json.
 * P15 declarative field-path setValue ops only; before values are the session-base (H3) values.
 */
import { pathToFileURL } from "node:url";
import { runPatch, setValue, type PatchOp } from "../patch-raw";

const ID = "dev_pca_lockout_max_demands_01";

export const ops: PatchOp[] = [
  setValue({
    id: ID,
    path: ["rationale","correct","en"],
    before: "The lockout interval is 8 minutes. Maximum delivered demand doses in 1 hour = floor(60 ÷ 8) = floor(7.5) = 7 doses. The partial interval does not allow another full dose.",
    after: "Two settings on the pump screen limit demand doses. The lockout interval is 8 minutes: if the button is available at the start of the hour, doses can be delivered at 0, 8, 16, 24, 32, 40, 48, and 56 minutes (8 doses); if a full lockout must pass first, 60 ÷ 8 = 7.5, rounded down to 7 doses. The 1-hour limit is 1.4 mg and each demand dose is 0.2 mg, so 1.4 ÷ 0.2 = 7 doses. The pump does not deliver a dose that would exceed the 1-hour limit, so the maximum is 7 delivered demand doses in 1 hour.",
  }),
  setValue({
    id: ID,
    path: ["rationale","correct","zh"],
    before: "锁定间隔为8分钟。1小时内最多给予的需求剂量次数 = 向下取整(60 ÷ 8) = 向下取整(7.5) = 7次。不完整的间隔不能再给予一次完整剂量。",
    after: "泵屏幕上有两项设置限制需求剂量。锁定间隔为8分钟：如果在这1小时开始时按键即可用，可在第0、8、16、24、32、40、48和56分钟给药（8次）；如果必须先经过一个完整的锁定间隔，60 ÷ 8 = 7.5，向下取整为7次。1小时限量为1.4 mg，每次需求剂量为0.2 mg，因此1.4 ÷ 0.2 = 7次。泵不会给予超过1小时限量的剂量，因此1小时内最多给予7次需求剂量。",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",0,"en"],
    before: "The answer is the integer number of complete lockout intervals that fit into 60 minutes.",
    after: "The answer is the smaller of two counts: the doses the 8-minute lockout allows in 60 minutes (7 or 8) and the doses the 1-hour limit allows (1.4 mg ÷ 0.2 mg = 7).",
  }),
  setValue({
    id: ID,
    path: ["rationale","byChoice",0,"zh"],
    before: "答案是60分钟内可容纳的完整锁定间隔数，取整数。",
    after: "答案取两个数中较小者：8分钟锁定间隔在60分钟内允许的次数（7或8次），以及1小时限量允许的次数（1.4 mg ÷ 0.2 mg = 7次）。",
  }),
  setValue({
    id: ID,
    path: ["testTakingStrategy","en"],
    before: "For a lockout calculation, divide 60 minutes by the lockout time and round down because a partial lockout period cannot deliver a dose.",
    after: "For a PCA maximum, check every limit on the pump screen: count the doses the lockout interval allows in the hour, divide the 1-hour limit by the demand dose, and use the smaller number.",
  }),
  setValue({
    id: ID,
    path: ["testTakingStrategy","zh"],
    before: "计算锁定间隔题时，用60分钟除以锁定时间并向下取整，因为不完整的锁定时段不能给药。",
    after: "计算PCA最大给药次数时，要核对泵屏幕上的每一项限制：计算锁定间隔在1小时内允许的次数，用1小时限量除以需求剂量，然后取较小的数。",
  }),
  setValue({
    id: ID,
    path: ["meta","visual_justification"],
    before: "The maximum number of demand doses depends on the lockout_min value shown only on the pump screen.",
    after: "The maximum number of demand doses depends on the lockout_min, demand_dose, and limit_1h values shown only on the pump screen.",
  }),
];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runPatch(ops);
