import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const ARTILLERIST: SubclassTemplate = {
  id: "artillerist",
  classId: "artificer",
  source: "Tasha's Cauldron of Everything",

  progression: {
    3: [
      "artificer.artillerist.artillerist_tool_proficiency",
      "artificer.artillerist.artillerist_spells",
      "artificer.artillerist.eldritch_cannon",
    ],
    5: ["artificer.artillerist.arcane_firearm"],
    9: ["artificer.artillerist.explosive_cannon"],
    15: ["artificer.artillerist.fortified_position"],
  },
};
