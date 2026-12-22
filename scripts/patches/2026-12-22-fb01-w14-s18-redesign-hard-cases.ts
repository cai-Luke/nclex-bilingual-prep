// MAINT-2026-12-22-FB01-W14-S18-REDESIGN · fb01-w14-gagent-s18 redesigns (hard-cases-canonical)
// Preconditions from 6a497467a329f6b85a0860637275355ed4c0f3f7
import { runPatch, setValue } from "../patch-raw";

runPatch([
  setValue({
    id: "sa_post_mortem_01",
    path: ["itemType"],
    before: "ordered_response",
    after: "select_all",
    note: "s18 Q27 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): ordered_response → select_all, dignified care after death. Sources: Lothian §9.3.1, Cornwall §6.7.11–12, RUH.",
  }),
  setValue({
    id: "sa_post_mortem_01",
    path: ["stem"],
    before: {"en": "The nurse is performing post-mortem care. Place the steps in the correct order.", "zh": "护士正在进行尸体料理。按正确的顺序排列步骤。"},
    after: {"en": "A client receiving comfort-focused end-of-life care has just died on the medical unit. The death was expected. The family is at the bedside and asks that their religious customs be observed. Which actions should the nurse take when providing care after death? Select all that apply.", "zh": "一名接受以舒适为主的临终照护的患者刚在内科病房去世，属于预期死亡。家属在床旁，并要求遵循其宗教习俗。护士在进行遗体料理时应采取哪些措施？选择所有适用项。"},
    note: "s18 Q27 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): ordered_response → select_all, dignified care after death. Sources: Lothian §9.3.1, Cornwall §6.7.11–12, RUH.",
  }),
  setValue({
    id: "sa_post_mortem_01",
    path: ["options"],
    before: [{"id": "B", "en": "Remove tubes and dressings (unless autopsy is required)", "zh": "移除导管和敷料（除非需要尸检）"}, {"id": "D", "en": "Allow family privacy with the deceased", "zh": "允许家属与死者单独相处"}, {"id": "C", "en": "Wash the body and place a clean gown", "zh": "清洗尸体并穿上干净的衣服"}, {"id": "A", "en": "Close the eyes and position the head on a pillow", "zh": "闭合双眼并将头部置于枕头上"}],
    after: [{"id": "A", "en": "Confirm that death has been verified and documented according to facility policy before starting care after death.", "zh": "开始遗体料理前，确认已按机构政策完成死亡确认并记录。"}, {"id": "D", "en": "Report the death to the medical examiner, because every death in the hospital must be referred.", "zh": "将该死亡报告法医，因为医院内所有死亡都必须转介。"}, {"id": "B", "en": "Ask the family about cultural or religious wishes for care of the body, and accommodate them where possible.", "zh": "询问家属对遗体料理的文化或宗教意愿，并尽可能予以满足。"}, {"id": "F", "en": "Ask the family to leave the room until all care of the body is complete.", "zh": "请家属离开房间，直到遗体料理全部完成。"}, {"id": "E", "en": "Lay the client flat with the head supported on a pillow, and gently close the eyes.", "zh": "使患者平卧，头部垫枕支撑，并轻轻闭合双眼。"}, {"id": "C", "en": "Remove or leave lines, tubes, and devices according to facility policy and whether the death must be reported to the medical examiner.", "zh": "根据机构政策以及该死亡是否须报告法医，决定移除或保留管路、导管和装置。"}],
    note: "s18 Q27 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): ordered_response → select_all, dignified care after death. Sources: Lothian §9.3.1, Cornwall §6.7.11–12, RUH.",
  }),
  setValue({
    id: "sa_post_mortem_01",
    path: ["correct"],
    before: ["A", "B", "C", "D"],
    after: ["A", "B", "C", "E"],
    note: "s18 Q27 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): ordered_response → select_all, dignified care after death. Sources: Lothian §9.3.1, Cornwall §6.7.11–12, RUH.",
  }),
  setValue({
    id: "sa_post_mortem_01",
    path: ["rationale"],
    before: {"correct": {"en": "Positioning prevents pooling of blood (livor mortis) in the face. Cleaning and removing tubes (if allowed) follows before family viewing.", "zh": "体位放置可防止面部血液淤积（尸斑）。在让家属见最后一面之前，先进行清洁和移除导管（如果允许）。"}, "byChoice": [{"refId": "A", "en": "Closing eyes and elevating the head must be done immediately to prevent facial discoloration from blood pooling (livor mortis).", "zh": "必须立即闭合双眼并抬高头部，以防止血液淤积导致面部变色（尸斑）。"}, {"refId": "B", "en": "Removing invasive tubes and soiled dressings is done next to prepare the body, unless contraindicated by autopsy requirements.", "zh": "接下来要移除侵入性导管和脏敷料以整理遗体，除非因尸检要求而禁忌。"}, {"refId": "C", "en": "Washing the body and placing a clean gown ensures a clean and dignified appearance before the family's visit.", "zh": "清洗身体并换上干净的衣服，确保在家属探视前外观干净且有尊严。"}, {"refId": "D", "en": "Allowing family privacy with their loved one is the final step, conducted once the environment and body are fully prepared.", "zh": "在环境和遗体完全准备好后，进行最后一步，允许家属与逝者单独相处。"}]},
    after: {"correct": {"en": "Care after death preserves the client's dignity and respects the family. The nurse confirms that death has been verified and documented, asks about and honors cultural or religious wishes, lays the body flat with the head supported and the eyes closed, and follows facility policy on lines and devices, which depends on whether the death must be reported. An expected death is not routinely referred to the medical examiner, and the family may stay or take part in care if they wish.", "zh": "遗体料理应维护逝者尊严并尊重家属。护士应确认已完成死亡确认并记录，询问并尊重文化或宗教意愿，使遗体平卧、头部垫枕并闭合双眼，并按机构政策处理管路和装置（取决于该死亡是否须报告）。预期死亡通常无需转介法医，家属如愿意可留在床旁或参与料理。"}, "byChoice": [{"refId": "A", "en": "Care after death begins only once death has been verified and documented according to policy.", "zh": "只有在按政策完成死亡确认并记录后，才开始遗体料理。"}, {"refId": "B", "en": "Religious and cultural practices can affect washing, dressing, and who handles the body, so the nurse asks before proceeding.", "zh": "宗教和文化习俗可能影响清洗、穿衣以及由谁接触遗体，因此护士应先询问再进行。"}, {"refId": "C", "en": "If the death must be reported, lines and devices are usually left in place; otherwise they are removed per facility policy.", "zh": "如该死亡须报告，通常保留管路和装置；否则按机构政策移除。"}, {"refId": "D", "en": "An expected death from a known illness is not routinely referred; referral depends on local reporting criteria, such as an unexpected or unexplained death.", "zh": "已知疾病导致的预期死亡通常无需转介；是否转介取决于当地报告标准，例如意外或原因不明的死亡。"}, {"refId": "E", "en": "Laying the body flat with the head supported and the eyes closed keeps the body aligned and gives the family a peaceful, dignified appearance.", "zh": "使遗体平卧、头部垫枕并闭合双眼，可保持身体对线，并为家属呈现安详、有尊严的外观。"}, {"refId": "F", "en": "Family members may stay with the client and may take part in care if they wish; they are not required to leave.", "zh": "家属可留在逝者身边，如愿意也可参与料理，无需要求其离开。"}]},
    note: "s18 Q27 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): ordered_response → select_all, dignified care after death. Sources: Lothian §9.3.1, Cornwall §6.7.11–12, RUH.",
  }),
  setValue({
    id: "sa_post_mortem_01",
    path: ["testTakingStrategy"],
    before: {"en": "Think about the aesthetic appearance of the deceased for the family.", "zh": "考虑死者在家属面前的美学外观。"},
    after: {"en": "Care after death centers on dignity, the family's wishes, and facility policy, including whether the death must be reported.", "zh": "遗体料理以尊严、家属意愿和机构政策为中心，包括该死亡是否须报告。"},
    note: "s18 Q27 REDESIGN (Workasaurus adjudication 2026-12-22; Luke scope 20:58Z): ordered_response → select_all, dignified care after death. Sources: Lothian §9.3.1, Cornwall §6.7.11–12, RUH.",
  }),
]);
