import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const ARCANE_TRICKSTER: SubclassTemplate = {
  id: "arcane_trickster",
  classId: "rogue",
  source: "Player's Handbook",

  spellcastingTemplate: {
    id: "arcane_trickster_spellcasting",
    kind: "standard",
    progression: "third",
    ability: "INT",
  },
  progression: {
    3: [
      "rogue.arcane_trickster.spellcasting_arcane_trickster",
      "rogue.arcane_trickster.mage_hand_legerdemain",
    ],
    9: ["rogue.arcane_trickster.magical_ambush"],
    13: ["rogue.arcane_trickster.versatile_trickster"],
    17: ["rogue.arcane_trickster.spell_thief"],
  },
};
