import { ClassTemplate } from "@/core/entities/rules/class-template";

export const PALADIN: ClassTemplate = {
  id: "paladin",

  hitDie: 10,

  primaryAbilities: ["STR", "CHA"],
  savingThrows: ["WIS", "CHA"],

  spellcastingTemplate: {
    id: "paladin_spellcasting",
    ability: "CHA",
    kind: "standard",
    progression: "half",
  },
  progression: {
    1: ["paladin.divine_sense", "paladin.lay_on_hands"],
    2: [
      "paladin.fighting_style_paladin",
      "paladin.spellcasting_paladin",
      "paladin.divine_smite",
    ],
    3: ["paladin.divine_health", "paladin.sacred_oath"],
    4: ["ability_score_improvement"],
    5: ["extra_attack"],
    6: ["paladin.aura_of_protection"],
    8: ["ability_score_improvement"],
    10: ["paladin.aura_of_courage"],
    11: ["paladin.improved_divine_smite"],
    12: ["ability_score_improvement"],
    14: ["paladin.cleansing_touch"],
    15: ["paladin.sacred_oath_feature_paladin"],
    19: ["ability_score_improvement"],
  },

  featuresByLevel: {
    1: [
      {
        id: "paladin.divine_sense",
        source: "class" as const,
        level: 1,
        grants: [
          { type: "action", id: "divine_sense" },
          { type: "resource", id: "divine_sense" },
        ],
        tags: ["senses"],
      },
      {
        id: "paladin.lay_on_hands",
        source: "class" as const,
        level: 1,
        grants: [
          { type: "action", id: "lay_on_hands" },
          { type: "resource", id: "lay_on_hands" },
        ],
        tags: ["healing", "cleansing"],
      },
    ],

    2: [
      {
        id: "paladin.fighting_style_paladin",
        source: "class" as const,
        level: 2,
        grants: [{ type: "choice", id: "fighting_style_paladin", picks: 1 }],
        tags: ["build-choice"],
      },
      {
        id: "paladin.spellcasting_paladin",
        source: "class" as const,
        level: 2,
        tags: ["spellcasting"],
      },
      {
        id: "paladin.divine_smite",
        source: "class" as const,
        level: 2,
        grants: [{ type: "action", id: "divine_smite" }],
        tags: ["combat", "damage"],
      },
    ],

    3: [
      {
        id: "paladin.divine_health",
        source: "class" as const,
        level: 3,
        tags: ["inmunity", "disease"],
      },
      {
        id: "paladin.sacred_oath",
        source: "class" as const,
        level: 3,
        grants: [{ type: "resource", id: "channel_divinity" }],
        tags: ["subclass"],
      },
    ],

    4: [
      {
        id: "ability_score_improvement",
        source: "class" as const,
        level: 4,
        tags: ["ASI"],
      },
    ],

    5: [
      {
        id: "extra_attack",
        source: "class" as const,
        level: 5,
        tags: ["attack"],
      },
    ],

    6: [
      {
        id: "paladin.aura_of_protection",
        source: "class" as const,
        level: 6,
        tags: ["saving-throw", "bonus"],
      },
    ],

    8: [
      {
        id: "ability_score_improvement",
        source: "class" as const,
        level: 8,
        tags: ["ASI"],
      },
    ],

    10: [
      {
        id: "paladin.aura_of_courage",
        source: "class" as const,
        level: 10,
        tags: ["inmunity", "frightened"],
      },
    ],

    11: [
      {
        id: "paladin.improved_divine_smite",
        source: "class" as const,
        level: 11,
        grants: [{ type: "action", id: "improved_divine_smite" }],
        tags: ["damage"],
      },
    ],

    12: [
      {
        id: "ability_score_improvement",
        source: "class" as const,
        level: 12,
        tags: ["ASI"],
      },
    ],

    14: [
      {
        id: "paladin.cleansing_touch",
        source: "class" as const,
        level: 14,
        grants: [
          { type: "action", id: "cleansing_touch" },
          { type: "resource", id: "cleansing_touch" },
        ],
        tags: ["cleansing"],
      },
    ],

    15: [
      {
        id: "paladin.sacred_oath_feature_paladin",
        source: "class" as const,
        level: 15,
        tags: ["subclass"],
      },
    ],

    19: [
      {
        id: "ability_score_improvement",
        source: "class" as const,
        level: 19,
        tags: ["ASI"],
      },
    ],
  },
};
