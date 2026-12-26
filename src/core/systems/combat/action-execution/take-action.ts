import { ActionInstance } from "@/core/entities/actions/action-instance";
import { Character } from "@/core/entities/character/Character";
import { RuntimeModifierInstance } from "@/core/entities/rules/stats.types";
import { decreaseActionResource } from "@/core/entities/combat/action-economy";
import { applyStackingRule } from "@/core/systems/stats/modifiers-stacking-helper";
import { ExpiryCondition } from "@/core/entities/rules/duration/expiry-condition";
import { onActionTaken } from "../combat-triggers";
import {
  AdvantagePolarity,
  AdvantageInstance,
} from "@/core/entities/rules/advantage/advantage-instance";
import * as Crypto from "expo-crypto";
import { instantiateModifier } from "@/core/rules/character/modifiers-helper";
import { getModifierTemplateById } from "@/core/data/registries/modifiers.registry";
import { ModifierInstance } from "@/core/entities/modifiers/Modifier";
import { buildExpiryConditions } from "@/core/rules/combat/expiry-helper";
import {
  applyStatus,
  removeStatusesById,
  revokeRuntimeEffectsBySource,
} from "@/core/rules/combat/runtime-effects-helper";
import { resolveStatValue } from "../../stats/stat-resolver";
import { StatusInstance } from "@/core/entities/combat/status-instance";
import {
  buildResourceContext,
  ResourceContext,
} from "@/core/rules/character/resource-max";
import { applyResourceDelta } from "@/core/rules/character/resource-spend";
import { buildOverrideContext } from "@/core/rules/overrides/active-overrides";
import { resolveTemplateWith } from "@/core/rules/overrides/resolve-template";
export { applyResourceDelta };
import {
  PaymentChoice,
  PaymentFailure,
} from "@/core/entities/actions/cost-option";
import { pay } from "@/core/rules/costs/payment";
import { resolveCostChoices } from "@/core/rules/costs/resolve-cost-choices";
import {
  evalNum,
  isSatisfied,
} from "@/core/rules/predicate/evaluate-predicate";
import { Num } from "@/core/entities/rules/expr/expr";
import { StatModel } from "@/core/entities/rules/stats.types";
import {
  receiveHealing,
  setTempHp,
} from "@/core/rules/combat/damage-and-healing";

/** undefined = no duration given; null = given but unresolvable. */
function resolveRounds(
  n: Num | undefined,
  ctx: ResourceContext,
): number | undefined | null {
  if (n === undefined) return undefined;
  const v = evalNum(n, ctx);
  return v === undefined ? null : Math.max(0, Math.floor(v));
}

function buildActionEffectContext(character: Character): ResourceContext {
  return {
    ...buildResourceContext(character),
    resolveStat: (stat: StatModel) => resolveStatValue(character, stat),
  };
}

export function applyRuntimeModifier(
  character: Character,
  modifier: ModifierInstance,
  expiryConditions?: ExpiryCondition[],
): Character {
  if (!character.combatState) return character;

  const id = Crypto.randomUUID();

  const runtimeInstance: RuntimeModifierInstance = {
    id,
    modifier,
    expiryConditions,
  };

  return {
    ...character,
    combatState: {
      ...character.combatState,
      runtimeModifiers: {
        ...character.combatState.runtimeModifiers,
        [id]: runtimeInstance,
      },
    },
  };
}

export function applyRuntimeAdvantage(
  character: Character,
  nodeId: string,
  polarity: AdvantagePolarity,
  sourceId: string,
  expiryConditions?: ExpiryCondition[],
): Character {
  if (!character.combatState) return character;

  const id = Crypto.randomUUID();
  const instance: AdvantageInstance = {
    id,
    nodeId,
    polarity,
    sourceId,
    expiryConditions,
  };

  return {
    ...character,
    combatState: {
      ...character.combatState,
      runtimeAdvantageInstances: {
        ...character.combatState.runtimeAdvantageInstances,
        [id]: instance,
      },
    },
  };
}

export function isActionAvailable(
  character: Character,
  action: ActionInstance,
  ctx?: ResourceContext,
): boolean {
  if (!character.combatState) return false;

  const eco = character.combatState.actionEconomy;
  const hasActionEconomy =
    action.duration.kind !== "economy" ||
    {
      action: eco.actions,
      bonusAction: eco.bonusActions,
      reaction: eco.reactions,
    }[action.duration.slot].current > 0;
  if (!hasActionEconomy) return false;

  let rc = ctx;
  rc ??= buildResourceContext(character);
  if (
    !isSatisfied(
      action.requires,
      { character, resolveResource: rc.resolveResource },
      "open",
    )
  ) {
    return false;
  }

  const options = action.costOptions ?? [];
  if (options.length === 0) return true;
  return resolveCostChoices(character, options, rc).some((c) => c.affordable);
}

export type ExecuteResult =
  | { ok: true }
  | { ok: false; failure: PaymentFailure };

export function executeAction(
  action: ActionInstance,
  ctx: {
    character: Character;
    dispatch: (update: Character) => void;
    payment?: PaymentChoice;
  },
): ExecuteResult {
  const options = action.costOptions ?? [];
  let updatedCharacter = ctx.character;

  if (updatedCharacter.combatState) {
    updatedCharacter = onActionTaken(updatedCharacter, action.id);
  }

  // Pay first. Everything above is local: a failure returns before anything is dispatched.
  if (options.length > 0) {
    const option = ctx.payment
      ? options.find((o) => o.id === ctx.payment!.optionId)
      : options.length === 1
        ? options[0]
        : undefined;
    if (!option) return { ok: false, failure: { kind: "unknownOption" } };
    const paid = pay(
      updatedCharacter,
      option,
      ctx.payment?.params ?? {},
      buildResourceContext(updatedCharacter),
    );
    if (!paid.ok) return paid;
    updatedCharacter = paid.character;
  }

  let resourceCtx: ResourceContext | undefined;
  const rc = () => (resourceCtx ??= buildResourceContext(updatedCharacter));

  for (const effect of action.effects) {
    switch (effect.type) {
      case "modifyResource": {
        // Only gains reach here (spends are normalized into costOptions). Gains clamp and never block.
        const amount = evalNum(effect.amount, rc());
        if (amount === undefined) break; // unresolvable: skip, never throw
        updatedCharacter = applyResourceDelta(
          updatedCharacter,
          effect.resourceId,
          Math.trunc(amount),
          rc(),
        );
        break;
      }
      case "heal": {
        const amount = evalNum(
          effect.amount,
          buildActionEffectContext(updatedCharacter),
        );
        if (amount === undefined) break;
        updatedCharacter = receiveHealing(amount, updatedCharacter);
        break;
      }
      case "gainTempHp": {
        const amount = evalNum(
          effect.amount,
          buildActionEffectContext(updatedCharacter),
        );
        if (amount === undefined) break;
        updatedCharacter = setTempHp(
          Math.max(updatedCharacter.hitPoints.temporalHP, amount),
          updatedCharacter,
        );
        break;
      }
      case "applyModifier": {
        if (!updatedCharacter.combatState) break;

        const currentRound = updatedCharacter.combatState.round;

        const rounds = resolveRounds(effect.durationRounds, rc());
        if (rounds === null) {
          console.warn(
            `[actions] "${action.id}": unresolvable duration; ${effect.type} skipped`,
          );
          break;
        }

        for (const modifierId of effect.modifiers) {
          const template = getModifierTemplateById(modifierId);
          const modifierInstance = instantiateModifier(
            template,
            updatedCharacter,
            action.id,
          );

          updatedCharacter = applyStackingRule(
            updatedCharacter,
            modifierInstance.templateId,
            effect.stacking,
          );

          const expiryConditions = buildExpiryConditions(
            currentRound,
            rounds,
            effect.endsAt,
            effect.endsEarlyOn,
          );

          updatedCharacter = applyRuntimeModifier(
            updatedCharacter,
            modifierInstance,
            expiryConditions,
          );
        }
        break;
      }
      case "applyAdvantage": {
        if (!updatedCharacter.combatState) break;

        const currentRound = updatedCharacter.combatState.round;
        const rounds = resolveRounds(effect.durationRounds, rc());
        if (rounds === null) {
          console.warn(
            `[actions] "${action.id}": unresolvable duration; ${effect.type} skipped`,
          );
          break;
        }

        const expiryConditions = buildExpiryConditions(
          currentRound,
          rounds,
          effect.endsAt,
          effect.endsEarlyOn,
        );

        for (const nodeId of effect.nodeIds) {
          updatedCharacter = applyRuntimeAdvantage(
            updatedCharacter,
            nodeId,
            effect.polarity,
            action.id,
            expiryConditions,
          );
        }
        break;
      }
      case "applyStatus": {
        if (!updatedCharacter.combatState) break;
        const overrideContext = buildOverrideContext(updatedCharacter);
        const template = resolveTemplateWith(
          "status",
          effect.statusId,
          overrideContext,
        ).template;

        const rounds = resolveRounds(effect.durationRounds, rc());
        if (rounds === null) {
          console.warn(
            `[actions] "${action.id}": unresolvable duration; ${effect.type} skipped`,
          );
          break;
        }

        const limit =
          template.limitStat !== undefined
            ? resolveStatValue(updatedCharacter, {
                type: "derived",
                key: template.limitStat,
              })
            : undefined;
        const timed = buildExpiryConditions(
          updatedCharacter.combatState.round,
          rounds,
          effect.endsAt,
          effect.endsEarlyOn,
        );
        const instance: StatusInstance = {
          id: `${effect.statusId}:${action.id}`,
          statusId: effect.statusId,
          sourceId: action.id,
          expiryConditions: [
            ...(template.defaultExpiry ?? []),
            ...(timed ?? []),
          ],
        };
        updatedCharacter = {
          ...updatedCharacter,
          combatState: applyStatus(
            updatedCharacter.combatState,
            instance,
            limit,
            overrideContext,
          ),
        };
        break;
      }

      case "endEffects": {
        if (!updatedCharacter.combatState) break;
        let cs = updatedCharacter.combatState;
        const overrideContext = buildOverrideContext(updatedCharacter);
        for (const statusId of effect.statusIds ?? [])
          cs = removeStatusesById(cs, statusId, overrideContext);
        for (const sourceId of effect.sourceIds ?? [])
          cs = revokeRuntimeEffectsBySource(cs, sourceId);
        updatedCharacter = { ...updatedCharacter, combatState: cs };
        break;
      }
    }
  }

  if (action.duration.kind === "economy") {
    updatedCharacter = decreaseActionResource(
      updatedCharacter,
      action.duration.slot,
    );
  }

  ctx.dispatch(updatedCharacter);
  return { ok: true };
}
