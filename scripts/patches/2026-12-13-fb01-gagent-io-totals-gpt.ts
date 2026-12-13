import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "gpt_visual_smoke_2026_06_12_fib_io_net_balance_04",
    path: ["visual"],
    before: {"kind": "io_record", "periodLabel": {"en": "0700-1500 shift", "zh": "0700-1500 班次"}, "intake": [{"label": "PO water", "volumeMl": 360}, {"label": "0.9% NaCl IV", "volumeMl": 750}, {"label": "IV antibiotic", "volumeMl": 100}], "output": [{"label": "Foley urine", "volumeMl": 420}, {"label": "Emesis", "volumeMl": 150}], "caption": {"en": "Intake and output flowsheet", "zh": "出入量记录单"}},
    after: {"kind": "io_record", "periodLabel": {"en": "0700-1500 shift", "zh": "0700-1500 班次"}, "intake": [{"label": "PO water", "volumeMl": 360}, {"label": "0.9% NaCl IV", "volumeMl": 750}, {"label": "IV antibiotic", "volumeMl": 100}], "output": [{"label": "Foley urine", "volumeMl": 420}, {"label": "Emesis", "volumeMl": 150}], "caption": {"en": "Intake and output flowsheet", "zh": "出入量记录单"}, "showTotals": false},
    note: "MAINT-2026-12-13-FB01-GAGENT-IO: same defect, net balance item",
  }),
  setValue({
    id: "gpt_visual_smoke_2026_06_12_mc_io_output_total_05",
    path: ["visual"],
    before: {"kind": "io_record", "periodLabel": {"en": "1500-2300 shift", "zh": "1500-2300 班次"}, "intake": [{"label": "Tube feeding", "volumeMl": 480}, {"label": "Free-water flushes", "volumeMl": 180}], "output": [{"label": "Urine", "volumeMl": 525}, {"label": "JP drain", "volumeMl": 70}, {"label": "Loose stool", "volumeMl": 200}], "caption": {"en": "Intake and output flowsheet", "zh": "出入量记录单"}},
    after: {"kind": "io_record", "periodLabel": {"en": "1500-2300 shift", "zh": "1500-2300 班次"}, "intake": [{"label": "Tube feeding", "volumeMl": 480}, {"label": "Free-water flushes", "volumeMl": 180}], "output": [{"label": "Urine", "volumeMl": 525}, {"label": "JP drain", "volumeMl": 70}, {"label": "Loose stool", "volumeMl": 200}], "caption": {"en": "Intake and output flowsheet", "zh": "出入量记录单"}, "showTotals": false},
    note: "MAINT-2026-12-13-FB01-GAGENT-IO: same defect, output total item",
  }),
  setValue({
    id: "gpt_visual_smoke_2026_06_12_matrix_io_totals_06",
    path: ["visual"],
    before: {"kind": "io_record", "periodLabel": {"en": "2300-0700 shift", "zh": "2300-0700 班次"}, "intake": [{"label": "D5W IV", "volumeMl": 600}, {"label": "PO ice chips", "volumeMl": 120}], "output": [{"label": "Urine", "volumeMl": 350}, {"label": "Nasogastric drainage", "volumeMl": 225}], "caption": {"en": "Intake and output flowsheet", "zh": "出入量记录单"}},
    after: {"kind": "io_record", "periodLabel": {"en": "2300-0700 shift", "zh": "2300-0700 班次"}, "intake": [{"label": "D5W IV", "volumeMl": 600}, {"label": "PO ice chips", "volumeMl": 120}], "output": [{"label": "Urine", "volumeMl": 350}, {"label": "Nasogastric drainage", "volumeMl": 225}], "caption": {"en": "Intake and output flowsheet", "zh": "出入量记录单"}, "showTotals": false},
    note: "MAINT-2026-12-13-FB01-GAGENT-IO: same defect, totals matrix",
  }),
]);
