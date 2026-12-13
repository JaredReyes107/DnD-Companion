import { Character } from "@/core/entities/character/Character";
import { applyTimingTriggers } from "@/core/rules/character/resource-recharge";
import { startNewTurn } from "@/core/rules/combat/combat-runtime";
import {
  sweepExpiredByEvent,
  sweepExpiredPassiveAdvantage,
} from "@/core/rules/combat/expiry-helper";

export function onActionTaken(
  character: Character,
  actionId: string,
): Character {
  if (!character.combatState) return character;
  return {
    ...character,
    combatState: sweepExpiredByEvent(
      character.combatState,
      {
        type: "actionTaken",
        actionId,
      },
      character,
    ),
  };
}

export function onZeroHp(character: Character): Character {
  if (!character.combatState) return character;
  return {
    ...character,
    combatState: sweepExpiredByEvent(
      character.combatState,
      { type: "zeroHp" },
      character,
    ),
  };
}

export function onStartTurn(character: Character): Character {
  const advanced = startNewTurn(character);
  const swept: Character = advanced.combatState
    ? {
        ...advanced,
        combatState: sweepExpiredByEvent(
          advanced.combatState,
          {
            type: "turnStarted",
            newRound: advanced.combatState.round,
          },
          advanced,
        ),
      }
    : advanced;
  return applyTimingTriggers(swept, ["roundStart", "turnStart"]);
}

export function onEndTurn(character: Character): Character {
  if (!character.combatState) return character;
  const swept: Character = {
    ...character,
    combatState: sweepExpiredByEvent(
      character.combatState,
      {
        type: "turnEnded",
        round: character.combatState.round,
      },
      character,
    ),
  };
  return applyTimingTriggers(swept, ["turnEnd"]);
}

export function onLongRest(character: Character): Character {
  const swept = sweepExpiredPassiveAdvantage(character, { type: "longRest" });
  if (!swept.combatState) return swept;
  return {
    ...swept,
    combatState: sweepExpiredByEvent(
      swept.combatState,
      { type: "longRest" },
      swept,
    ),
  };
}

export function onShortRest(character: Character): Character {
  const swept = sweepExpiredPassiveAdvantage(character, { type: "shortRest" });
  if (!swept.combatState) return swept;
  return {
    ...swept,
    combatState: sweepExpiredByEvent(
      swept.combatState,
      { type: "shortRest" },
      swept,
    ),
  };
}
