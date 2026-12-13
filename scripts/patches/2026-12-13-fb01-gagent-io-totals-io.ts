import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "io_fib_hf_net_balance_01",
    path: ["visual"],
    before: {"kind": "io_record", "periodLabel": {"en": "0700–1500 shift", "zh": "0700–1500 班次"}, "intake": [{"label": "PO water", "volumeMl": 360}, {"label": "Soup", "volumeMl": 240}, {"label": "0.9% NaCl IV", "volumeMl": 500}, {"label": "IV piggyback antibiotic", "volumeMl": 100}], "output": [{"label": "Foley urine", "volumeMl": 560}, {"label": "Emesis", "volumeMl": 60}], "caption": {"en": "Intake and output flowsheet", "zh": "出入量记录单"}},
    after: {"kind": "io_record", "periodLabel": {"en": "0700–1500 shift", "zh": "0700–1500 班次"}, "intake": [{"label": "PO water", "volumeMl": 360}, {"label": "Soup", "volumeMl": 240}, {"label": "0.9% NaCl IV", "volumeMl": 500}, {"label": "IV piggyback antibiotic", "volumeMl": 100}], "output": [{"label": "Foley urine", "volumeMl": 560}, {"label": "Emesis", "volumeMl": 60}], "caption": {"en": "Intake and output flowsheet", "zh": "出入量记录单"}, "showTotals": false},
    note: "MAINT-2026-12-13-FB01-GAGENT-IO: same defect, net balance item",
  }),
  setValue({
    id: "io_fib_postop_output_total_06",
    path: ["visual"],
    before: {"kind": "io_record", "periodLabel": {"en": "1500–2300 shift", "zh": "1500–2300 班次"}, "intake": [{"label": "PO fluids", "volumeMl": 300}, {"label": "IV maintenance fluid", "volumeMl": 600}], "output": [{"label": "Voided urine", "volumeMl": 350}, {"label": "Chest tube drainage", "volumeMl": 180}, {"label": "Jackson-Pratt drainage", "volumeMl": 90}], "caption": {"en": "Postoperative intake and output", "zh": "术后出入量记录"}},
    after: {"kind": "io_record", "periodLabel": {"en": "1500–2300 shift", "zh": "1500–2300 班次"}, "intake": [{"label": "PO fluids", "volumeMl": 300}, {"label": "IV maintenance fluid", "volumeMl": 600}], "output": [{"label": "Voided urine", "volumeMl": 350}, {"label": "Chest tube drainage", "volumeMl": 180}, {"label": "Jackson-Pratt drainage", "volumeMl": 90}], "caption": {"en": "Postoperative intake and output", "zh": "术后出入量记录"}, "showTotals": false},
    note: "MAINT-2026-12-13-FB01-GAGENT-IO: s06 #13: exhibit printed the Output total the item asks for",
  }),
]);
