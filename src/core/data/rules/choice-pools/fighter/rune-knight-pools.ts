import { ChoicePoolTemplate } from "@/core/entities/rules/choice-pool-template";

export const RUNE_KNIGHT_POOLS: Record<string, ChoicePoolTemplate> = {
  rune_knight_runes: {
    id: "rune_knight_runes",
    selectionTrigger: { type: "levelUp" },
    optionIds: [
      "cloud_rune",
      "fire_rune",
      "frost_rune",
      "stone_rune",
      "hill_rune",
      "storm_rune",
    ],
    allowDuplicates: false,
  },
};
