import { ActionInstance } from "@/core/entities/actions/action-instance";
import { spend } from "@/core/data/actions/cost-builders";

export const CLOCKWORK_SOUL_ACTIONS: Record<string, ActionInstance> = {
  restore_balance: {
    id: "restore_balance",
    sourceId: "clockwork_soul",
    boards: ["combat"],
    duration: { kind: "economy", slot: "reaction" },
    effects: [
      {
        type: "modifyResource",
        resourceId: "restore_balance",
        amount: -1,
      },
    ],
  },
  bastion_of_law: {
    id: "bastion_of_law",
    sourceId: "clockwork_soul",
    boards: ["combat"],
    duration: { kind: "economy", slot: "action" },
    effects: [
      {
        type: "modifyResource",
        resourceId: "sorcery_points",
        amount: -1,
      },
      //TODO: Variable cost. 1-5 sp
      //TODO: Modifier. Until long rest or reuse of this feature.
      // - Target might be different from self, grants action
    ],
  },
  trance_of_order: {
    id: "trance_of_order",
    sourceId: "clockwork_soul",
    boards: ["combat"],
    duration: { kind: "economy", slot: "bonusAction" },
    costOptions: [
      {
        id: "trance_of_order_feature",
        lines: [spend("trance_of_order")],
      },
      {
        id: "trance_of_order_sorcery_points",
        lines: [spend("sorcery_points", 5)],
      },
    ],
    effects: [],
  },
  clockwork_cavalcade: {
    id: "clockwork_cavalcade",
    sourceId: "clockwork_soul",
    boards: ["combat"],
    duration: { kind: "economy", slot: "action" },
    costOptions: [
      {
        id: "clockwork_cavalcade_feature",
        lines: [spend("clockwork_cavalcade")],
      },
      {
        id: "clockwork_cavalcade_sorcery_points",
        lines: [spend("sorcery_points", 7)],
      },
    ],
    effects: [],
  },
};
