import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const GLAMOUR: SubclassTemplate = {
  id: "glamour",
  classId: "bard",
  source: "Xanathar's Guide to Everything",
  progression: {
    3: [
      "bard.glamour.mantle_of_inspiration",
      "bard.glamour.enthralling_performance",
    ],
    6: ["bard.glamour.mantle_of_majesty"],
    14: ["bard.glamour.unbreakable_majesty"],
  },
};
