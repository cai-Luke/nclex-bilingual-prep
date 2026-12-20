// MAINT-2026-12-20-FB01-W11-S15-MECH · fb01-w11-gagent-s15
// Preconditions from 3a4f98730767c64e322e68de876eff45e1ee859d
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "claude_a_sata_tracheostomy_09",
    path: ["options", 0, "zh"],
    before: "清洁后在气管造口处放置剪开的纱布敷料。",
    after: "清洁后在气管造口处放置预开口的纱布敷料。",
    note: "s15 Q17 M6. Distinguish pre-split gauze in D from gauze cut during care.",
  }),
  setValue({
    id: "claude_a_sata_tracheostomy_09",
    path: ["rationale", "correct", "zh"],
    before: "无菌技术预防感染，护理前吸痰清理气道，剪开的纱布吸收分泌物且不产生棉絮，冲洗内套管去除清洁残余。",
    after: "无菌技术预防感染，护理前吸痰清理气道，预开口纱布吸收分泌物且不产生棉絮，冲洗内套管去除清洁残余。",
    note: "s15 Q17 M6. Use the pre-split dressing in the explanation.",
  }),
  setValue({
    id: "claude_a_sata_tracheostomy_09",
    path: ["rationale", "byChoice", 3, "zh"],
    before: "剪开的纱布垫吸收引流液，且不会像普通纱布那样在造口留下棉絮。",
    after: "预开口纱布垫可吸收引流液，且不会像剪开的普通纱布那样在造口留下棉絮。",
    note: "s15 Q17 M6. Contrast pre-split gauze with cut standard gauze in D feedback.",
  }),
]);
