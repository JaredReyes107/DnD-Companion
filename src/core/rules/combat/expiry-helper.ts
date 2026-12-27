import { ExpiryCondition } from "@/core/entities/rules/duration/expiry-condition";
import { CombatState } from "@/core/entities/combat/combat-state";
import { RuntimeModifierInstance } from "@/core/entities/rules/stats.types";
import { AdvantageInstance } from "@/core/entities/rules/advantage/advantage-instance";
import { Character } from "@/core/entities/character/Character";
import { cascadeStatusRemoval } from "./runtime-effects-helper";
import { buildOverrideContext } from "@/core/rules/overrides/active-overrides";

export type ExpiryEvent =
  | { type: "turnStarted"; newRound: number }
  | { type: "turnEnded"; round: number }
  | { type: "zeroHp" }
  | { type: "actionTaken"; actionId: string }
  | { type: "longRest" }
  | { type: "shortRest" }
  | { type: "initiativeRoll" }
  | { type: "attack" }
  | { type: "attackHit" }
  | { type: "attackMiss" }
  | { type: "criticalHit" }
  | { type: "damageRoll" }
  | { type: "damageTaken" }
  | { type: "damageDealt" }
  | { type: "healingReceived" }
  | { type: "savingThrow" }
  | { type: "skillCheck" }
  | { type: "movement" }
  | { type: "spellCast" }
  | { type: "activation" };

export function isExpiredByEvent(
  conditions: ExpiryCondition[] | undefined,
  event: ExpiryEvent,
): boolean {
  if (!conditions) return false;

  return conditions.some((condition) => {
    switch (condition.type) {
      case "endOfTurn":
        return event.type === "turnEnded" && event.round >= condition.round;
      case "startOfTurn":
        return (
          event.type === "turnStarted" && event.newRound >= condition.round
        );
      case "onZeroHp":
        return event.type === "zeroHp";
      case "onAnyAction":
        return event.type === "actionTaken";
      case "onSpecificAction":
        return (
          event.type === "actionTaken" && event.actionId === condition.actionId
        );
      case "onLongRest":
        return event.type === "longRest";
      case "onShortRest":
        return event.type === "shortRest";
      case "onInitiativeRoll":
        return event.type === "initiativeRoll";
      case "onAttack":
        return event.type === "attack";
      case "onAttackHit":
        return event.type === "attackHit";
      case "onAttackMiss":
        return event.type === "attackMiss";
      case "onCriticalHit":
        return event.type === "criticalHit";
      case "onDamageRoll":
        return event.type === "damageRoll";
      case "onDamageTaken":
        return event.type === "damageTaken";
      case "onDamageDealt":
        return event.type === "damageDealt";
      case "onHealingReceived":
        return event.type === "healingReceived";
      case "onSavingThrow":
        return event.type === "savingThrow";
      case "onSkillCheck":
        return event.type === "skillCheck";
      case "onMovement":
        return event.type === "movement";
      case "onSpellCast":
        return event.type === "spellCast";
      case "onTurnStart":
        return event.type === "turnStarted";
      case "onTurnEnd":
        return event.type === "turnEnded";
      case "onActivation":
        return event.type === "activation";
    }
  });
}

export function buildExpiryConditions(
  currentRound: number,
  durationRounds?: number,
  endsAt: "startOfTurn" | "endOfTurn" = "startOfTurn",
  endsEarlyOn?: ExpiryCondition[],
): ExpiryCondition[] | undefined {
  const conditions: ExpiryCondition[] = [...(endsEarlyOn ?? [])];
  if (durationRounds !== undefined) {
    conditions.push(
      endsAt === "endOfTurn"
        ? { type: "endOfTurn", round: currentRound + durationRounds - 1 }
        : { type: "startOfTurn", round: currentRound + durationRounds },
    );
  }
  return conditions.length > 0 ? conditions : undefined;
}

/**
 * Sweeps both runtimeModifiers and runtimeAdvantageInstances against a
 * single event, in one pass. This is now the one place either record
 * type gets filtered by expiry — call sites should never filter
 * runtimeModifiers/runtimeAdvantageInstances by hand.
 */
export function sweepExpiredByEvent(
  combatState: CombatState,
  event: ExpiryEvent,
  character?: Character,
): CombatState {
  const nextModifiers: Record<string, RuntimeModifierInstance> = {};
  for (const [id, instance] of Object.entries(combatState.runtimeModifiers)) {
    if (!isExpiredByEvent(instance.expiryConditions, event))
      nextModifiers[id] = instance;
  }

  const nextAdvantage: Record<string, AdvantageInstance> = {};
  for (const [id, instance] of Object.entries(
    combatState.runtimeAdvantageInstances,
  )) {
    if (!isExpiredByEvent(instance.expiryConditions, event))
      nextAdvantage[id] = instance;
  }

  const expired = combatState.statuses.filter((s) =>
    isExpiredByEvent(s.expiryConditions, event),
  );
  let next: CombatState = {
    ...combatState,
    runtimeModifiers: nextModifiers,
    runtimeAdvantageInstances: nextAdvantage,
    statuses: combatState.statuses.filter((s) => !expired.includes(s)),
  };
  const overrideContext = character
    ? buildOverrideContext(character)
    : undefined;
  for (const s of expired) {
    next = cascadeStatusRemoval(next, s, overrideContext);
  }
  return next;
}

export function sweepExpiredPassiveAdvantage(
  character: Character,
  event: ExpiryEvent,
): Character {
  const next: Record<string, AdvantageInstance> = {};
  for (const [id, instance] of Object.entries(
    character.checks.passiveAdvantageInstances,
  )) {
    if (!isExpiredByEvent(instance.expiryConditions, event))
      next[id] = instance;
  }
  return {
    ...character,
    checks: { ...character.checks, passiveAdvantageInstances: next },
  };
}
