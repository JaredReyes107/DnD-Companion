import { AdvantageTemplate } from "@/core/entities/rules/advantage/advantage-template";

// TODO: Equipment gating for Rune Knight runes is deferred to the items phase.
export const RUNE_KNIGHT_ADVANTAGES: Record<string, AdvantageTemplate> = {
  giants_might_str: {
    id: "giants_might_str",
    sourceId: "giants_might",
    nodeIds: ["skillCheck.STR", "savingThrow.STR"],
    polarity: "advantage",
  },
  cloud_rune_passive: {
    id: "cloud_rune_passive",
    sourceId: "cloud_rune",
    nodeIds: ["sleight_of_hand", "deception"],
    polarity: "advantage",
  },
  frost_rune_passive: {
    id: "frost_rune_passive",
    sourceId: "frost_rune",
    nodeIds: ["animal_handling", "intimidation"],
    polarity: "advantage",
  },
  stone_rune_passive: {
    id: "stone_rune_passive",
    sourceId: "stone_rune",
    nodeIds: ["insight"],
    polarity: "advantage",
  },
  storm_rune_passive: {
    id: "storm_rune_passive",
    sourceId: "storm_rune",
    nodeIds: ["arcana"],
    polarity: "advantage",
  },
};
