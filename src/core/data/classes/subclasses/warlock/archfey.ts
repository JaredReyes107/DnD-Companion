import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const ARCHFEY: SubclassTemplate = {
  id: "archfey",
  classId: "warlock",
  source: "Player's Handbook",
  progression: {
    1: [
      "warlock.archfey.archfey_expanded_spells",
      "warlock.archfey.fey_presence",
    ],
    6: ["warlock.archfey.misty_escape"],
    10: ["warlock.archfey.beguiling_defenses"],
    14: ["warlock.archfey.dark_delirium"],
  },
};
