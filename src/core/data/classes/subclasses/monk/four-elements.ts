import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const FOUR_ELEMENTS: SubclassTemplate = {
  id: "four_elements",
  classId: "monk",
  source: "Players Handbook",
  progression: {
    3: ["monk.four_elements.disciple_of_the_elements"],
  },
};
