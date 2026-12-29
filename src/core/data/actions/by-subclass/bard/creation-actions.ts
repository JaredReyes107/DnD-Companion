import { ActionInstance } from "@/core/entities/actions/action-instance";
import { anySlot, spend, spendSlot } from "@/core/data/actions/cost-builders";

export const CREATION_ACTIONS: Record<string, ActionInstance> = {
  performance_of_creation: {
    id: "performance_of_creation",
    sourceId: "creation",
    boards: ["combat", "roleplay", "exploration", "downtime"],
    duration: { kind: "economy", slot: "action" },
    costOptions: [
      {
        id: "performance_of_creation_feature",
        lines: [spend("performance_of_creation")],
      },
      {
        id: "performance_of_creation_slot",
        params: [anySlot(2)],
        lines: [spendSlot],
      },
    ],
    effects: [],
  },
  animating_performance: {
    id: "animating_performance",
    sourceId: "creation",
    boards: ["combat"],
    duration: { kind: "economy", slot: "action" },
    costOptions: [
      {
        id: "animating_performance_feature",
        lines: [spend("animating_performance")],
      },
      {
        id: "animating_performance_slot",
        params: [anySlot(3)],
        lines: [spendSlot],
      },
    ],
    effects: [],
  },
};
