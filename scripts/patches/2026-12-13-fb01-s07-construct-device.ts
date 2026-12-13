import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "dev_enteral_volume_shift_01",
    path: ["visual", "settings"],
    before: [{"key": "mode", "text": "continuous feeding"}, {"key": "rate_ml_hr", "value": 75, "unit": "mL/hr"}, {"key": "duration_min", "value": 480, "unit": "min"}, {"key": "vtbi_ml", "value": 600, "unit": "mL"}],
    after: [{"key": "mode", "text": "continuous feeding"}, {"key": "rate_ml_hr", "value": 75, "unit": "mL/hr"}, {"key": "duration_min", "value": 480, "unit": "min"}],
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #14: the pump screen printed the asked-for answer (VTBI 600 mL); VTBI setting removed, rate and duration remain",
  }),
  setValue({
    id: "dev_pca_max_dose_basal_01",
    path: ["visual", "settings"],
    before: [{"key": "drug", "text": "hydromorphone"}, {"key": "concentration", "text": "0.2 mg/mL"}, {"key": "mode", "text": "PCA+basal"}, {"key": "demand_dose", "value": 0.2, "unit": "mg"}, {"key": "lockout_min", "value": 10, "unit": "min"}, {"key": "basal_rate", "value": 0.2, "unit": "mg/hr"}, {"key": "limit_1h", "value": 1.4, "unit": "mg"}],
    after: [{"key": "drug", "text": "hydromorphone"}, {"key": "concentration", "text": "0.2 mg/mL"}, {"key": "mode", "text": "PCA+basal"}, {"key": "demand_dose", "value": 0.2, "unit": "mg"}, {"key": "lockout_min", "value": 10, "unit": "min"}, {"key": "basal_rate", "value": 0.2, "unit": "mg/hr"}],
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #14 sweep: the 1-hour limit on the screen equalled the asked-for maximum (1.4 mg); limit setting removed",
  }),
  setValue({
    id: "dev_pca_max_dose_basal_01",
    path: ["visual", "caption"],
    before: {"en": "PCA dose-limit settings", "zh": "PCA剂量限制设置"},
    after: {"en": "Current PCA pump settings", "zh": "当前PCA泵设置"},
    note: "MAINT-2026-12-13-FB01-S07-CONSTRUCT: s07 #14 sweep: the 1-hour limit on the screen equalled the asked-for maximum (1.4 mg); caption no longer says dose-limit",
  }),
]);
