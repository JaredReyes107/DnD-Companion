import { ClassTemplate } from "@/core/entities/rules/class-template";

export const WIZARD: ClassTemplate = {
  id: "wizard",

  hitDie: 6,

  primaryAbilities: ["INT"],
  savingThrows: ["INT", "WIS"],

  spellcastingTemplate: {
    id: "wizard_spellcasting",
    ability: "INT",
    kind: "standard",
    progression: "full",
  },
  progression: {
    1: ["wizard.spellcasting_wizard", "wizard.arcane_recovery"],
    2: ["wizard.arcane_tradition"],
    18: ["wizard.spell_mastery"],
    20: ["wizard.signature_spells"],
  },
};
