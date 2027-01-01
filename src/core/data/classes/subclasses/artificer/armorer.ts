import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const ARMORER: SubclassTemplate = {
  id: "armorer",
  classId: "artificer",
  source: "Tasha's Cauldron of Everything",

  progression: {
    3: [
      "artificer.armorer.tools_of_the_trade",
      "artificer.armorer.armorer_spells",
      "artificer.armorer.arcane_armor",
      "artificer.armorer.armor_model",
    ],
    5: ["extra_attack"],
    9: ["artificer.armorer.armor_modifications"],
    15: ["artificer.armorer.perfected_armor"],
  },
};
