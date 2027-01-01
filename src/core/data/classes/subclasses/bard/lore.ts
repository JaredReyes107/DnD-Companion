import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const LORE: SubclassTemplate = {
  id: "lore",
  classId: "bard",
  source: "Player's Handbook",
  progression: {
    3: ["bard.lore.cutting_words", "bard.lore.extra_proficiencies"],
    6: ["bard.lore.additional_magical_secrets"],
    14: ["bard.lore.peerless_skill"],
  },
};
