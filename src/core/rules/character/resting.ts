import { Character } from "@/core/entities/character/Character";
import { endCombat } from "@/core/rules/combat/combat-helper";
import { onLongRest, onShortRest } from "@/core/systems/combat/combat-triggers";
import { getMaximumHitDice } from "./hit-dice-helper";
import { applyTimingTriggers } from "./resource-recharge";

export const LONG_REST_HIT_DICE_RECOVERY = (totalHitDice: number): number =>
  Math.max(1, Math.floor(totalHitDice / 2));

const recoverHitDiceOnLongRest = (character: Character): Character => {
  const maximumHitDice = getMaximumHitDice(character);
  const totalHitDice = Object.values(maximumHitDice).reduce(
    (total, amount) => total + amount,
    0,
  );
  let remainingRecovery = LONG_REST_HIT_DICE_RECOVERY(totalHitDice);
  const currentHitDice = { ...character.currentHitDice };

  const diceSizes = Object.keys(maximumHitDice)
    .map(Number)
    .sort((left, right) => right - left);

  for (const diceSize of diceSizes) {
    if (remainingRecovery === 0) break;

    const maximum = maximumHitDice[diceSize];
    const current = currentHitDice[diceSize] ?? 0;
    const recovered = Math.min(maximum - current, remainingRecovery);

    if (recovered > 0) {
      currentHitDice[diceSize] = current + recovered;
      remainingRecovery -= recovered;
    }
  }

  return { ...character, currentHitDice };
};

/**
 * Artificial long rest (potion, spell, homebrew): every long-rest effect, but
 * combat continues. Effects that expire on a long rest are still swept.
 * A long rest also fires shortRest triggers.
 */
export function takeLongRest(character: Character): Character {
  const withRecoveredHitDice = recoverHitDiceOnLongRest(character);
  const healed: Character = {
    ...withRecoveredHitDice,
    hitPoints: {
      ...withRecoveredHitDice.hitPoints,
      temporalHP: 0,
      currentHP: withRecoveredHitDice.hitPoints.currentMaximumHP,
    },
    ...(withRecoveredHitDice.combatState && {
      combatState: {
        ...withRecoveredHitDice.combatState,
        deathSaves: { successes: 0, failures: 0 },
      },
    }),
  };
  return onLongRest(applyTimingTriggers(healed, ["longRest", "shortRest"]));
}

/** Natural long rest: the artificial one, then combat ends and everything combat-scoped is gone. */
export function takeNaturalLongRest(character: Character): Character {
  return endCombat(takeLongRest(character));
}

export function takeShortRest(character: Character): Character {
  return onShortRest(applyTimingTriggers(character, ["shortRest"]));
}
