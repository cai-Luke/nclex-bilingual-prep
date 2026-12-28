import type { RhythmStripVisual } from "./kinds/rhythmStrip";
import type { CapnographySpec } from "./kinds/capnography/types";
import type { VitalsTrendSpec } from "./kinds/vitals_trend/types";
import type { LabTrendSpec } from "./kinds/lab_trend/types";
import type { MarSpec } from "./kinds/mar/types";
import type { IoRecordSpec } from "./kinds/io_record/types";
import type { MedLabelSpec } from "./kinds/medication_label/types";
import type { DeviceScreenSpec } from "./kinds/device_screen/types";
import type { BurnMapSpec } from "./kinds/burn_map/types";
import type { FetalMonitoringSpec } from "./kinds/fetal_monitoring/types";
import type { InjectionSiteSpec } from "./kinds/injection_site/types";
import type { IoTrendSpec } from "./kinds/io_trend/types";

import type { ChestDrain } from "./kinds/chest_drain";
import type { EquipmentSetup } from "./kinds/equipment_setup";
import type { FundalPosition } from "./kinds/fundal_position";
import type { ClinicalScene } from "./kinds/clinical_scene";

// Append-only: add ` | CapnographyVisual` etc. as kinds land. This is the ONLY
// shared compile-time touch-point when adding a visual kind.
export type QuestionVisual = RhythmStripVisual | CapnographySpec | VitalsTrendSpec | LabTrendSpec | MarSpec | IoRecordSpec | MedLabelSpec | DeviceScreenSpec | BurnMapSpec | FetalMonitoringSpec | InjectionSiteSpec | IoTrendSpec | ChestDrain | EquipmentSetup | FundalPosition | ClinicalScene;

export interface VisualBase {
  kind: string;
  caption?: { en: string; zh?: string };
}
