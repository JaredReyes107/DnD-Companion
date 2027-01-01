import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const BERSERKER: SubclassTemplate = {
  id: "berserker",
  classId: "barbarian",
  source: "Players Handbook",

  progression: {
    3: ["barbarian.berserker.frenzy"],
    6: ["barbarian.berserker.mindless_rage"],
    10: ["barbarian.berserker.intimidating_presence"],
    14: ["barbarian.berserker.retaliation"],
  },
};
