import { ActionInstance } from "@/core/entities/actions/action-instance";
import { spend } from "@/core/data/actions/cost-builders";
import { E } from "@/core/entities/rules/expr/expr";

export const DREAMS_ACTIONS: Record<string, ActionInstance> = {
  balm_of_the_summer_court: {
    id: "balm_of_the_summer_court",
    sourceId: "dreams",
    duration: { kind: "economy", slot: "bonusAction" },
    boards: ["combat"],
    costOptions: [
      {
        id: "balm_of_the_summer_court_dice",
        params: [
          {
            id: "dice",
            kind: "range",
            min: E.n(1),
            max: E.min(
              E.resource("balm_of_the_summer_court", "current"),
              E.div(E.classLevel("druid"), E.n(2)),
            ),
          },
        ],
        lines: [spend("balm_of_the_summer_court", E.param("dice"))],
      },
    ],
    effects: [{ type: "gainTempHp", amount: E.param("dice") }],
  },
  hidden_paths_self: {
    id: "hidden_paths_self",
    sourceId: "dreams",
    duration: { kind: "economy", slot: "bonusAction" },
    boards: ["combat", "exploration"],
    effects: [
      {
        type: "modifyResource",
        resourceId: "hidden_paths",
        amount: -1,
      },
    ],
  },
  hidden_paths_other: {
    id: "hidden_paths_other",
    sourceId: "dreams",
    duration: { kind: "economy", slot: "bonusAction" },
    boards: ["combat", "exploration"],
    effects: [
      {
        type: "modifyResource",
        resourceId: "hidden_paths",
        amount: -1,
      },
    ],
  },
  walker_in_dreams: {
    id: "walker_in_dreams",
    sourceId: "dreams",
    duration: { kind: "instantaneous" },
    boards: ["combat", "exploration"],
    effects: [
      {
        type: "modifyResource",
        resourceId: "walker_in_dreams",
        amount: -1,
      },
    ],
    // TODO: spellcasting mechanic (Dream / Scrying / Teleportation Circle)
  },
};
