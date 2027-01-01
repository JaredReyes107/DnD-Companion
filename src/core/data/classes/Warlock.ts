import { ClassTemplate } from "@/core/entities/rules/class-template";

export const WARLOCK: ClassTemplate = {
  id: "warlock",

  hitDie: 8,

  primaryAbilities: ["CHA"],
  savingThrows: ["INT", "CHA"],

  spellcastingTemplate: {
    id: "warlock_spellcasting",
    ability: "CHA",
    kind: "pact",
  },
  progression: {
    1: ["warlock.otherworldly_patron", "warlock.pact_magic"],
    2: ["warlock.eldritch_invocations"],
    3: ["warlock.pact_boon"],
    11: ["warlock.mystic_arcanum_6"],
    13: ["warlock.mystic_arcanum_7"],
    15: ["warlock.mystic-arcanum_8"],
    17: ["warlock.mystic_arcanum_9"],
    20: ["warlock.eldritch_master"],
  },
};
