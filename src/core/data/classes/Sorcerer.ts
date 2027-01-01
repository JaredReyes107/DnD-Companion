import { ClassTemplate } from "@/core/entities/rules/class-template";

export const SORCERER: ClassTemplate = {
  id: "sorcerer",

  hitDie: 6,

  primaryAbilities: ["CHA"],
  savingThrows: ["CON", "CHA"],

  spellcastingTemplate: {
    id: "sorcerer_spellcasting",
    ability: "CHA",
    kind: "standard",
    progression: "full",
  },
  progression: {
    1: ["sorcerer.spellcasting_sorcerer", "sorcerer.sorcerous_origin"],
    2: ["sorcerer.font_of_magic"],
    3: ["sorcerer.metamagic"],
    20: ["sorcerer.sorcerous_restoration"],
  },
};
