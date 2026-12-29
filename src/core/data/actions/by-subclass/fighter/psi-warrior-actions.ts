import { ActionInstance } from "@/core/entities/actions/action-instance";
import { spend } from "@/core/data/actions/cost-builders";

export const PSI_WARRIOR_ACTIONS: Record<string, ActionInstance> = {
  psionic_recovery: {
    id: "psionic_recovery",
    sourceId: "psi_warrior",
    boards: ["combat"],
    duration: { kind: "economy", slot: "bonusAction" },
    effects: [
      { type: "modifyResource", resourceId: "psionic_recovery", amount: -1 },
    ],
  },
  protective_field: {
    id: "protective_field",
    sourceId: "psi_warrior",
    boards: ["combat", "exploration"],
    duration: { kind: "economy", slot: "reaction" },
    effects: [
      { type: "modifyResource", resourceId: "psionic_dice", amount: -1 },
    ],
  },
  psionic_strike: {
    id: "psionic_strike",
    sourceId: "psi_warrior",
    boards: ["combat"],
    duration: { kind: "instantaneous" },
    effects: [
      { type: "modifyResource", resourceId: "psionic_dice", amount: -1 },
    ],
  },
  telekinetic_movement: {
    id: "telekinetic_movement",
    sourceId: "psi_warrior",
    boards: ["combat", "exploration", "roleplay"],
    duration: { kind: "economy", slot: "action" },
    costOptions: [
      {
        id: "telekinetic_movement_feature",
        lines: [spend("telekinetic_movement")],
      },
      {
        id: "telekinetic_movement_psionic",
        lines: [spend("psionic_dice")],
      },
    ],
    effects: [],
  },
  psi_powered_leap: {
    id: "psi_powered_leap",
    sourceId: "psi_warrior",
    boards: ["combat", "exploration"],
    duration: { kind: "economy", slot: "bonusAction" },
    costOptions: [
      {
        id: "psi_powered_leap_feature",
        lines: [spend("psi_powered_leap")],
      },
      {
        id: "psi_powered_leap_psionic",
        lines: [spend("psionic_dice")],
      },
    ],
    effects: [],
  },
  telekinetic_thrust: {
    id: "telekinetic_thrust",
    sourceId: "psi_warrior",
    boards: ["combat"],
    duration: { kind: "instantaneous" },
    effects: [
      //TODO: Only after dealing damage with 'Psionic Strike'
    ],
  },
  guarded_mind: {
    id: "guarded_mind",
    sourceId: "psi_warrior",
    boards: [],
    duration: { kind: "instantaneous" },
    effects: [
      {
        type: "modifyResource",
        resourceId: "psionic_dice",
        amount: -1,
      },
    ],
  },
  bulwark_of_force: {
    id: "bulwark_of_force",
    sourceId: "psi_warrior",
    boards: ["combat", "exploration"],
    duration: { kind: "economy", slot: "bonusAction" },
    costOptions: [
      {
        id: "bulwark_of_force_feature",
        lines: [spend("bulwark_of_force")],
      },
      {
        id: "bulwark_of_force_psionic",
        lines: [spend("psionic_dice")],
      },
    ],
    effects: [],
  },
  telekinetic_master_telekinesis: {
    id: "telekinetic_master_telekinesis",
    sourceId: "psi_warrior",
    boards: ["combat", "exploration", "roleplay"],
    duration: { kind: "economy", slot: "action" },
    costOptions: [
      {
        id: "telekinetic_master_feature",
        lines: [spend("telekinetic_master")],
      },
      {
        id: "telekinetic_master_psionic",
        lines: [spend("psionic_dice")],
      },
    ],
    effects: [],
  },
  telekinetic_master_attack: {
    id: "telekinetic_master_attack",
    sourceId: "psi_warrior",
    boards: ["combat", "exploration", "roleplay"],
    duration: { kind: "economy", slot: "bonusAction" },
    effects: [
      // TODO: Only if concentrating on 'Telekinesis'
    ],
  },
};
