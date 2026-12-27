import { ChoicePoolTemplate } from "@/core/entities/rules/choice-pool-template";

export const HUNTER_POOLS: Record<string, ChoicePoolTemplate> = {
  hunters_prey: {
    id: "hunters_prey",
    selectionTrigger: { type: "levelUp" },
    optionIds: ["colossus_slayer", "giant_killer", "horde_breaker"],
  },

  defensive_tactics: {
    id: "defensive_tactics",
    selectionTrigger: { type: "levelUp" },
    optionIds: ["escape_the_horde", "multiattack_defense", "steel_will"],
  },

  multiattack: {
    id: "multiattack",
    selectionTrigger: { type: "levelUp" },
    optionIds: ["volley", "whirlwind_attack"],
  },

  superior_hunters_defense: {
    id: "superior_hunters_defense",
    selectionTrigger: { type: "levelUp" },
    optionIds: [
      "evasion_hunter",
      "stand_against_the_tide",
      "uncanny_dodge_hunter",
    ],
  },
};
