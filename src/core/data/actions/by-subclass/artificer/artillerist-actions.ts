import { ActionInstance } from "@/core/entities/actions/action-instance";
import { anySlot, spend, spendSlot } from "@/core/data/actions/cost-builders";

export const ARTILLERIST_ACTIONS: Record<string, ActionInstance> = {
  eldritch_cannon_create: {
    id: "eldritch_cannon_create",
    sourceId: "artillerist",
    boards: ["combat", "exploration"],
    duration: { kind: "economy", slot: "action" },
    costOptions: [
      {
        id: "eldritch_cannon_create_reservoir",
        lines: [
          spend("eldritch_cannon_reservoir"),
          spend("eldritch_cannons_limit"),
        ],
      },
      {
        id: "eldritch_cannon_create_slot",
        params: [anySlot()],
        lines: [spendSlot, spend("eldritch_cannons_limit")],
      },
    ],
    effects: [],
    // TODO: Cannon type selection (Flamethrower/Force Ballista/Protector)
  },
  eldritch_cannon_activate: {
    id: "eldritch_cannon_activate",
    sourceId: "artillerist",
    boards: ["combat"],
    duration: { kind: "economy", slot: "bonusAction" },
    effects: [
      // Activation + Movement
    ],
  },
  eldritch_cannon_dismiss: {
    id: "eldritch_cannon_dismiss",
    sourceId: "artillerist",
    boards: ["combat", "exploration", "roleplay"],
    duration: { kind: "economy", slot: "action" },
    effects: [
      {
        type: "modifyResource",
        resourceId: "eldritch_cannons_limit",
        amount: -1,
      },
    ],
  },

  arcane_firearm_create: {
    id: "arcane_firearm_create",
    sourceId: "artillerist",
    boards: ["downtime"],
    duration: { kind: "instantaneous" },
    effects: [
      // TODO: Equipment. Item modifier
    ],
  },

  eldritch_cannon_detonate: {
    id: "eldritch_cannon_detonate",
    sourceId: "artillerist",
    boards: ["combat"],
    duration: { kind: "economy", slot: "action" },
    effects: [
      {
        type: "modifyResource",
        resourceId: "eldritch_cannons_limit",
        amount: -1,
      },
    ],
  },
};
