// React-free registration barrel. Side-effect imports register every kind at
// module load. Import THIS from non-React entrypoints (schema validation, Node
// scripts, tests); the app barrel (../index.ts) imports it too and adds the
// React dispatcher on top. Append-only as kinds land.
import "./rhythmStrip";
import "./capnography";
import "./vitals_trend";
import "./lab_trend";
import "./mar";
import "./io_record";
import "./medication_label";
import "./device_screen";
import "./burn_map";
import "./fetal_monitoring";
import "./injection_site";
import "./io_trend";
import "./chest_drain";
import "./equipment_setup";
import "./fundal_position";
import "./clinical_scene";
