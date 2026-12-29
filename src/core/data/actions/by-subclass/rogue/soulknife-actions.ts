import { ActionInstance } from "@/core/entities/actions/action-instance";
import { spend } from "@/core/data/actions/cost-builders";

export const SOULKNIFE_ACTIONS: Record<string, ActionInstance> = {
  psionic_energy_die_recover: {
    id: "psionic_energy_die_recover",
    sourceId: "soulknife",
    boards: ["combat", "exploration"],
    duration: { kind: "economy", slot: "bonusAction" },
    effects: [
      {
        type: "modifyResource",
        resourceId: "psionic_energy_dice",
        amount: 1,
      },
      {
        type: "modifyResource",
        resourceId: "psionic_energy_die_recover",
        amount: -1,
      },
    ],
  },

  psi_bolstered_knack: {
    id: "psi_bolstered_knack",
    sourceId: "soulknife",
    boards: ["exploration", "combat", "roleplay"],
    duration: { kind: "instantaneous" },
    effects: [
      {
        type: "modifyResource",
        resourceId: "psionic_energy_dice",
        amount: -1,
      },
    ],
  },

  psychic_whispers: {
    id: "psychic_whispers",
    sourceId: "soulknife",
    boards: ["exploration", "roleplay"],
    duration: { kind: "economy", slot: "action" },
    costOptions: [
      {
        id: "psychic_whispers_feature",
        lines: [spend("psychic_whispers")],
      },
      {
        id: "psychic_whispers_psionic",
        lines: [spend("psionic_energy_dice")],
      },
    ],
    effects: [],
  },

  psychic_blade_attack: {
    id: "psychic_blade_attack",
    sourceId: "soulknife",
    boards: ["combat"],
    duration: { kind: "economy", slot: "action" },
    effects: [],
  },

  psychic_blade_offhand_attack: {
    id: "psychic_blade_offhand_attack",
    sourceId: "soulknife",
    boards: ["combat"],
    trigger: ["onAttack"], //TODO: At least one attack with a psychic blade
    duration: { kind: "economy", slot: "bonusAction" },
    effects: [],
  },

  homing_strikes: {
    id: "homing_strikes",
    sourceId: "soulknife",
    boards: ["combat"],
    duration: { kind: "instantaneous" },
    trigger: ["onAttackMiss"],
    effects: [
      //TODO: Only spend if attack hit
      {
        type: "modifyResource",
        resourceId: "psionic_energy_dice",
        amount: -1,
      },
    ],
  },

  psychic_teleportation: {
    id: "psychic_teleportation",
    sourceId: "soulknife",
    boards: ["combat", "exploration"],
    duration: { kind: "economy", slot: "bonusAction" },
    effects: [
      {
        type: "modifyResource",
        resourceId: "psionic_energy_dice",
        amount: -1,
      },
    ],
  },

  psychic_veil: {
    id: "psychic_veil",
    sourceId: "soulknife",
    boards: ["combat", "exploration"],
    duration: { kind: "timed", minutes: 60 },
    costOptions: [
      {
        id: "psychic_veil_feature",
        lines: [spend("psychic_veil")],
      },
      {
        id: "psychic_veil_psionic",
        lines: [spend("psionic_energy_dice")],
      },
    ],
    effects: [],
  },

  rend_mind: {
    id: "rend_mind",
    sourceId: "soulknife",
    boards: ["combat"],
    duration: { kind: "instantaneous" },
    trigger: ["onAttackHit"], // When Psychic Blades deal Sneak Attack
    costOptions: [
      {
        id: "rend_mind_feature",
        lines: [spend("rend_mind")],
      },
      {
        id: "rend_mind_psionic",
        lines: [spend("psionic_energy_dice", 3)],
      },
    ],
    effects: [],
  },
};
