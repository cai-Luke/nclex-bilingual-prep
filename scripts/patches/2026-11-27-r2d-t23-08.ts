import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gpt_format8b_toddler_unknown_ingestion",
    "path": [
      "options",
      0,
      "zh"
    ],
    "before": "执行 Poison Control 或 webPOISONCONTROL 提供的产品特异性指示。",
    "after": "根据中毒控制中心或其在线工具 webPOISONCONTROL 的指导，针对该产品采取相应措施。"
  }),
  setValue({
    "id": "gpt_format8b_toddler_unknown_ingestion",
    "path": [
      "options",
      1,
      "zh"
    ],
    "before": "准备好产品容器和暴露信息，联系 Poison Control 或 webPOISONCONTROL。",
    "after": "准备好产品容器和暴露信息，联系中毒控制中心或使用其在线工具 webPOISONCONTROL。"
  }),
  setValue({
    "id": "gpt_format8b_toddler_unknown_ingestion",
    "path": [
      "rationale",
      "correct",
      "zh"
    ],
    "before": "首先阻止继续接触，然后快速筛查紧急危险信号。由于目前无危险信号，应携带容器及暴露信息联系 Poison Control 或 webPOISONCONTROL。随后按产品特异性指示处理，并依照指示继续观察或升级。不要催吐，也不要自行给予通用稀释液。",
    "after": "首先阻止继续接触，然后快速筛查紧急危险信号。由于目前无危险信号，应备好产品容器和暴露信息，联系中毒控制中心或使用其在线工具 webPOISONCONTROL。随后按产品特异性指示处理，并依照指示继续观察或升级。不要催吐，也不要自行给予通用稀释液。"
  }),
]);
