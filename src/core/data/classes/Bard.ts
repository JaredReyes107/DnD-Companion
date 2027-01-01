import { ClassTemplate } from "@/core/entities/rules/class-template";

export const BARD: ClassTemplate = {
  id: "bard",

  hitDie: 8,

  primaryAbilities: ["CHA"],
  savingThrows: ["DEX", "CHA"],

  spellcastingTemplate: {
    id: "bard_spellcasting",
    ability: "CHA",
    kind: "standard",
    progression: "full",
  },
  progression: {
    1: ["bard.bardic_inspiration", "bard.spellcasting_bard"],
    2: ["bard.jack_of_all_trades", "bard.song_of_rest"],
    3: ["bard.bard_college", "bard.expertise"],
    4: ["ability_score_improvement", "bard.bardic_versatility"],
    5: ["bard.font_of_inspiration"],
    6: ["bard.countercharm", "bard.bard_college_feature"],
    8: ["ability_score_improvement"],
    10: ["bard.expertise", "bard.magical_secrets"],
    12: ["ability_score_improvement"],
    14: ["bard.magical_secrets", "bard.bard_college_feature"],
    16: ["ability_score_improvement"],
    18: ["bard.magical_secrets"],
    19: ["ability_score_improvement"],
    20: ["bard.superior-inspiration"],
  },
};
