import { ClassTemplate } from "@/core/entities/rules/class-template";

export const DRUID: ClassTemplate = {
  id: "druid",

  hitDie: 8,

  primaryAbilities: ["WIS"],
  savingThrows: ["DEX", "WIS"],

  spellcastingTemplate: {
    id: "druid_spellcasting",
    ability: "WIS",
    kind: "standard",
    progression: "full",
  },
  progression: {
    1: ["druid.spellcasting_druid", "druid.druidic"],
    2: ["druid.wild_shape", "druid.druid_circle", "druid.wild_companion"],
    4: [
      "druid.wild_shape_improvement",
      "ability_score_improvement",
      "druid.cantrip_versatility",
    ],
    6: ["druid.druid_circle_feature"],
    8: ["druid.wild_shape_improvement", "ability_score_improvement"],
    10: ["druid.druid_circle_feature"],
    12: ["ability_score_improvement"],
    14: ["druid.druid_circle_feature"],
    16: ["ability_score_improvement"],
    18: ["druid.timeless_body", "druid.beast_spells"],
    19: ["ability_score_improvement"],
    20: ["druid.archdruid"],
  },
};
