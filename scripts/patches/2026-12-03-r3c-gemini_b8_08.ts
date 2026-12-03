import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    "id": "gemini_b8_08",
    "path": [
      "dropdowns",
      0,
      "options",
      0,
      "zh"
    ],
    "before": "迫促语 (Pressured speech)",
    "after": "迫促语",
    "note": "R3-R T07 U011 class C: remove the English gloss on the keyed option so every member of /dropdowns/0/options is Han-only"
  }),
]);
