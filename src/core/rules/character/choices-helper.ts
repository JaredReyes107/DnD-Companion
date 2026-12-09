import { Character } from "@/core/entities/character/Character";
import { ChoiceInstance } from "@/core/entities/character/choice-instance";
import { TimingTrigger } from "@/core/entities/rules/trigger";
import {
  OptionGrant,
  OptionTemplate,
} from "@/core/entities/rules/option-template";
import { GrantorRef, ResolvedGrant } from "@/core/entities/rules/grantor";
import {
  getOptionById,
  getOptionsForPool,
} from "@/core/data/registries/options.registry";
import { getChoicePoolById } from "@/core/data/registries/choice-pools.registry";
import {
  optionGrantsOfType,
  resolvedGrantsWithSources,
} from "../shared/grant-filters";
import { evaluateEligibility } from "./eligibility-helper";
import {
  ExpandedAdvantage,
  expandAdvantageTemplate,
} from "@/core/data/registries/advantage.registry";
import { resolveGrants } from "./resolve-grants";

export function getScopeKey(chain: ResolvedGrant["chain"]): string | undefined {
  const classSlot = chain.find(
    (ref): ref is Extract<GrantorRef, { kind: "class-slot" }> =>
      ref.kind === "class-slot",
  );
  return classSlot ? `class:${classSlot.instanceId}` : undefined;
}

function parseChoiceKey(key: string): { scopeKey?: string; poolId: string } {
  const slashIndex = key.indexOf("/");
  if (slashIndex === -1) {
    return { poolId: key };
  }

  return {
    scopeKey: key.slice(0, slashIndex),
    poolId: key.slice(slashIndex + 1),
  };
}

/**
 * Returns all OptionGrants earned by the character's current selections,
 * filtered to a specific grant type.
 */

function getGrantsFromChoices(
  character: Character,
  type: OptionGrant["type"],
): Set<string> {
  const ids = new Set<string>();

  for (const instance of Object.values(character.featureChoices)) {
    for (const optionId of instance.selectedOptionIds) {
      const option = getOptionById(optionId);
      optionGrantsOfType(option.grants, type).forEach((g) => {
        // proficiency grants key off `nodeId`, everything else off `id`
        ids.add("nodeId" in g ? g.nodeId : g.id);
      });
    }
  }

  return ids;
}

/**
 * Returns all advantage grants from selected options with their full shape
 * (nodeId, polarity, condition). Used by buildCharacterAdvantageInstances to
 * include choice-driven passive advantages (e.g. rune passives).
 */
export function getAdvantageGrantsFromChoices(
  character: Character,
): ExpandedAdvantage[] {
  return Object.values(character.featureChoices).flatMap((inst) =>
    inst.selectedOptionIds.flatMap((optionId) =>
      optionGrantsOfType(getOptionById(optionId).grants, "advantage").flatMap(
        (g) => expandAdvantageTemplate(g.id, optionId),
      ),
    ),
  );
}

// ---------------------------------------------------------------------------
// Grant resolution — consumed by build functions
// ---------------------------------------------------------------------------

export function getResourcesFromChoices(grants: ResolvedGrant[]) {
  return resolvedGrantsWithSources(grants, "resource", true);
}

export function getActionsFromChoices(grants: ResolvedGrant[]) {
  return resolvedGrantsWithSources(grants, "action", true);
}

export function getModifiersFromChoices(character: Character): Set<string> {
  return getGrantsFromChoices(character, "modifier");
}

export const getProficienciesFromChoices = (c: Character) =>
  getGrantsFromChoices(c, "proficiency");

/**
 * Returns how many picks a character is entitled to for a given pool
 * at their current class level.
 *
 * Returns 0 if the character doesn't have the class that owns the pool,
 * or if they haven't reached any unlock threshold yet.
 */

export function getTotalPicksForPool(
  character: Character,
  scopeKeyOrPoolId: string,
  poolIdArg?: string,
): number {
  const poolId = poolIdArg ?? scopeKeyOrPoolId;

  const grantedPicks = resolveGrants(character)
    .filter(
      (resolved) =>
        resolved.grant.type === "choice" &&
        resolved.grant.id === poolId &&
        (!poolIdArg || getScopeKey(resolved.chain) === scopeKeyOrPoolId),
    )
    .reduce(
      (sum, resolved) =>
        resolved.grant.type === "choice" &&
        typeof resolved.grant.picks === "number"
          ? sum + resolved.grant.picks
          : sum,
      0,
    );

  if (poolIdArg) return grantedPicks;

  const pool = getChoicePoolById(poolId);
  const classInstance = Object.values(character.classes.byId).find(
    (instance) => instance.classId === pool.classId,
  );
  if (!classInstance) return 0;

  return Object.entries(pool.picksAtLevel)
    .filter(([level]) => Number(level) <= classInstance.level)
    .reduce((max, [, picks]) => Math.max(max, picks), 0);
}

export function getUnfilledChoices(
  character: Character,
): Array<{ poolId: string; totalPicks: number; currentPicks: number }> {
  const unfilled: Array<{
    poolId: string;
    totalPicks: number;
    currentPicks: number;
  }> = [];

  const choices = bootstrapFeatureChoices(character);

  for (const [choiceKey, instance] of Object.entries(choices)) {
    const { scopeKey, poolId } = parseChoiceKey(choiceKey);
    const pool = getChoicePoolById(poolId);

    // Only surface onLevelUp pools here — rest and activation pools
    // are handled by their respective flows
    if (pool.selectionTrigger.type !== "levelUp") continue;

    const totalPicks = scopeKey
      ? getTotalPicksForPool(character, scopeKey, poolId)
      : getTotalPicksForPool(character, poolId);
    const currentPicks = instance.selectedOptionIds.length;

    if (currentPicks < totalPicks) {
      unfilled.push({ poolId, totalPicks, currentPicks });
    }
  }

  return unfilled;
}

/**
 * Bootstrapping — ensures featureChoices is seeded for all unlocked pools
 *
 * Walks all active features, finds every { type: "choice" } grant, and
 * ensures character.featureChoices has a ChoiceInstance for each pool.
 *
 * Never overwrites existing selections — safe to call on every save.
 * Returns a new featureChoices record (does not mutate the character).
 *
 * Also removes pools that are no longer granted by any active feature,
 * which handles the case where a homebrew feature is removed or a
 * character is rebuilt.
 */
export function bootstrapFeatureChoices(
  character: Character,
): Record<string, ChoiceInstance> {
  const next: Record<string, ChoiceInstance> = {};
  const grantedKeys = new Set<string>();
  const firstScopeByPool = new Map<string, string>();

  for (const resolved of resolveGrants(character)) {
    if (resolved.grant.type !== "choice") continue;

    const scopeKey = getScopeKey(resolved.chain);
    if (!scopeKey) continue;

    const choiceKey = `${scopeKey}/${resolved.grant.id}`;
    grantedKeys.add(choiceKey);
    if (!firstScopeByPool.has(resolved.grant.id)) {
      firstScopeByPool.set(resolved.grant.id, scopeKey);
    }
  }

  for (const choiceKey of grantedKeys) {
    const { scopeKey, poolId } = parseChoiceKey(choiceKey);
    const existing = character.featureChoices[choiceKey];
    const legacy =
      existing ??
      (firstScopeByPool.get(poolId) === scopeKey
        ? character.featureChoices[poolId]
        : undefined);

    if (legacy) {
      // Preserve existing selections — never overwrite
      next[choiceKey] = legacy;
    } else {
      // New pool unlocked — seed with empty selections
      next[choiceKey] = {
        poolId,
        selectedOptionIds: [],
      };
    }
  }

  // Pools not in grantedKeys are intentionally omitted —
  // this removes pools whose granting feature was removed.

  return next;
}

/**
 * Clears selectedOptionIds for all pools with the given selectionTrigger.
 * Returns a new featureChoices record (does not mutate).
 */
export function resetChoicesForTrigger(
  character: Character,
  trigger: TimingTrigger["type"],
): Record<string, ChoiceInstance> {
  const next = { ...character.featureChoices };

  for (const choiceKey of Object.keys(next)) {
    const { poolId } = parseChoiceKey(choiceKey);
    const pool = getChoicePoolById(poolId);

    if (pool.selectionTrigger.type === trigger) {
      next[choiceKey] = {
        ...next[choiceKey],
        selectedOptionIds: [],
      };
    }
  }

  return next;
}

export function getEligibleOptionsForPool(
  character: Character,
  poolId: string,
): OptionTemplate[] {
  return getOptionsForPool(poolId).filter(
    (option) =>
      !option.eligibility || evaluateEligibility(character, option.eligibility),
  );
}

export function getOverridesFromChoices(c: Character): Set<string> {
  return getGrantsFromChoices(c, "override");
}
