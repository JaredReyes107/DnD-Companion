import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const ORDER_OF_SCRIBES: SubclassTemplate = {
  id: "scribes",
  classId: "wizard",
  source: "Tasha's Cauldron of Everything",

  progression: {
    2: ["wizard.scribes.wizardly_quill", "wizard.scribes.awakened_spellbook"],
    6: ["wizard.scribes.manifest_mind"],
    10: ["wizard.scribes.master_scrivener"],
    14: ["wizard.scribes.one_with_the_word"],
  },
};
