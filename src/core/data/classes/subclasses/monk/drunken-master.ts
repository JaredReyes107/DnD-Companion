import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const DRUNKEN_MASTER: SubclassTemplate = {
  id: "drunken_master",
  classId: "monk",
  source: "Xanathar's Guide to Everything",

  progression: {
    3: [
      "monk.drunken_master.bonus_proficiencies_drunken_master",
      "monk.drunken_master.drunken_technique",
    ],
    6: ["monk.drunken_master.tipsy_sway"],
    11: ["monk.drunken_master.drunkards_luck"],
    17: ["monk.drunken_master.intoxicated_frenzy"],
  },
};
