import { ChoicePoolTemplate } from "@/core/entities/rules/choice-pool-template";

export const TOTEM_WARRIOR_POOLS: Record<string, ChoicePoolTemplate> = {
  totem_spirit: {
    id: "totem_spirit",
    selectionTrigger: { type: "levelUp" },
    optionIds: [
      "totem_spirit_bear",
      "totem_spirit_eagle",
      "totem_spirit_wolf",
      // XGE additions
      "totem_spirit_elk",
      "totem_spirit_tiger",
    ],
  },

  aspect_of_the_beast: {
    id: "aspect_of_the_beast",
    selectionTrigger: { type: "levelUp" },
    optionIds: [
      "aspect_bear",
      "aspect_eagle",
      "aspect_wolf",
      // XGE additions
      "aspect_elk",
      "aspect_tiger",
    ],
  },

  totemic_attunement: {
    id: "totemic_attunement",
    selectionTrigger: { type: "levelUp" },
    optionIds: [
      "attunement_bear",
      "attunement_eagle",
      "attunement_wolf",
      // XGE additions
      "attunement_elk",
      "attunement_tiger",
    ],
  },
};
