import { getMaximumHitDice } from "@/core/rules/character/hit-dice-helper";
import { Character } from "@/core/entities/character/Character";
import {
  onDamageTaken,
  onHealingReceived,
  onZeroHp,
} from "@/core/systems/combat/combat-triggers";

export function takeDamage(
  damageTaken: number,
  character: Character,
): Character {
  const remainingTempHP = character.hitPoints.temporalHP - damageTaken;

  if (remainingTempHP < 0) {
    const leftoverDamage = Math.abs(remainingTempHP);
    const remainingHP = character.hitPoints.currentHP - leftoverDamage;
    const resultingHp = Math.max(remainingHP, 0);

    const updated: Character = {
      ...character,
      hitPoints: {
        ...character.hitPoints,
        temporalHP: 0,
        currentHP: resultingHp,
      },
    };

    const afterDamage = onDamageTaken(updated);
    return resultingHp === 0 ? onZeroHp(afterDamage) : afterDamage;
  }

  const updated = {
    ...character,
    hitPoints: {
      ...character.hitPoints,
      temporalHP: remainingTempHP,
    },
  };
  return onDamageTaken(updated);
}

export function setTempHp(
  tempHpValue: number,
  character: Character,
): Character {
  return {
    ...character,
    hitPoints: {
      ...character.hitPoints,
      temporalHP: tempHpValue,
    },
  };
}

export function receiveHealing(
  HpRecovered: number,
  character: Character,
): Character {
  if (character.combatState) {
    return onHealingReceived({
      ...character,
      hitPoints: {
        ...character.hitPoints,
        currentHP: Math.min(
          character.hitPoints.currentHP + HpRecovered,
          character.hitPoints.currentMaximumHP,
        ),
      },
      combatState: {
        ...character.combatState,
        deathSaves: {
          successes: 0,
          failures: 0,
        },
      },
    });
  }

  return onHealingReceived({
    ...character,
    hitPoints: {
      ...character.hitPoints,
      currentHP: Math.min(
        character.hitPoints.currentHP + HpRecovered,
        character.hitPoints.currentMaximumHP,
      ),
    },
  });
}

export function setCurrentHp(HpValue: number, character: Character): Character {
  return {
    ...character,
    hitPoints: {
      ...character.hitPoints,
      currentHP: HpValue,
    },
  };
}

export function spendHitDie(
  hitDieSize: number,
  character: Character,
): Character {
  const newHitDiceAmount = character.currentHitDice;

  newHitDiceAmount[hitDieSize] =
    character.currentHitDice[hitDieSize] > 0
      ? character.currentHitDice[hitDieSize] - 1
      : 0;

  return {
    ...character,
    currentHitDice: newHitDiceAmount,
  };
}

export function recoverHitDie(
  hitDieSize: number,
  character: Character,
): Character {
  const maximumHitDiceAmount = getMaximumHitDice(character)[hitDieSize];
  const newHitDiceAmount = character.currentHitDice;

  newHitDiceAmount[hitDieSize] =
    character.currentHitDice[hitDieSize] < maximumHitDiceAmount
      ? character.currentHitDice[hitDieSize] + 1
      : character.currentHitDice[hitDieSize];

  return {
    ...character,
    currentHitDice: newHitDiceAmount,
  };
}
