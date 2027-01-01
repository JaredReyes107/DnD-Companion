import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const BEAST: SubclassTemplate = {
  id: "beast",
  classId: "barbarian",
  source: "Tasha's Cauldron of Everything",

  progression: {
    3: ["barbarian.beast.form_of_the_beast"],
    6: ["barbarian.beast.bestial_soul"],
    10: ["barbarian.beast.infectious_fury"],
    14: ["barbarian.beast.call_the_hunt"],
  },
};
