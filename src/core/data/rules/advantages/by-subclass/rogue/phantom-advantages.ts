import { AdvantageTemplate } from "@/core/entities/rules/advantage/advantage-template";
import { P } from "@/core/entities/rules/predicate/predicate";

export const PHANTOM_ADVANTAGES: Record<string, AdvantageTemplate> = {
  tokens_of_the_departed_soul_trinkets: {
    id: "tokens_of_the_departed_soul_trinkets",
    sourceId: "rogue.phantom.tokens_of_the_departed",
    nodeIds: ["savingThrow.CON"],
    polarity: "advantage",
    condition: P.resourceAtLeast("soul_trinkets", 1),
  },
};
