// rules/combat/runtime-effects-helper.ts (replace last turn's contents)
import { CombatState } from "@/core/entities/combat/combat-state";
import { StatusInstance } from "@/core/entities/combat/status-instance";
import { getStatusTemplateById } from "@/core/data/registries/status.registry";
import { OverrideContext } from "@/core/rules/overrides/active-overrides";
import { resolveTemplateWith } from "@/core/rules/overrides/resolve-template";

/** Everything a source applied: modifiers, advantage and statuses. */
export function revokeRuntimeEffectsBySource(
  cs: CombatState,
  sourceId: string,
): CombatState {
  return {
    ...cs,
    runtimeModifiers: Object.fromEntries(
      Object.entries(cs.runtimeModifiers).filter(
        ([, i]) => i.modifier.sourceId !== sourceId,
      ),
    ),
    runtimeAdvantageInstances: Object.fromEntries(
      Object.entries(cs.runtimeAdvantageInstances).filter(
        ([, i]) => i.sourceId !== sourceId,
      ),
    ),
    statuses: cs.statuses.filter((s) => s.sourceId !== sourceId),
  };
}

export function cascadeStatusRemoval(
  cs: CombatState,
  removed: StatusInstance,
  overrideContext?: OverrideContext,
): CombatState {
  const template = overrideContext
    ? resolveTemplateWith("status", removed.statusId, overrideContext).template
    : getStatusTemplateById(removed.statusId);
  const next = template.bindsSourceEffects
    ? revokeRuntimeEffectsBySource(cs, removed.sourceId)
    : cs;
  if (next.statuses.some((s) => s.statusId === removed.statusId)) return next;
  return next.statuses
    .filter((s) => {
      const statusTemplate = overrideContext
        ? resolveTemplateWith("status", s.statusId, overrideContext).template
        : getStatusTemplateById(s.statusId);
      return statusTemplate.dependsOn === removed.statusId;
    })
    .reduce(
      (state, instance) =>
        removeStatusInstance(state, instance, overrideContext),
      next,
    );
}

export function removeStatusInstance(
  cs: CombatState,
  instance: StatusInstance,
  overrideContext?: OverrideContext,
): CombatState {
  const without = {
    ...cs,
    statuses: cs.statuses.filter((s) => s.id !== instance.id),
  };
  return cascadeStatusRemoval(without, instance, overrideContext);
}

export function removeStatusesById(
  cs: CombatState,
  statusId: string,
  overrideContext?: OverrideContext,
): CombatState {
  return cs.statuses
    .filter((s) => s.statusId === statusId)
    .reduce(
      (state, instance) =>
        removeStatusInstance(state, instance, overrideContext),
      cs,
    );
}

export function applyStatus(
  cs: CombatState,
  instance: StatusInstance,
  limit?: number,
  overrideContext?: OverrideContext,
): CombatState {
  let next: CombatState = {
    ...cs,
    statuses: [...cs.statuses.filter((s) => s.id !== instance.id), instance], // re-applying = newest
  };

  const template = overrideContext
    ? resolveTemplateWith("status", instance.statusId, overrideContext).template
    : getStatusTemplateById(instance.statusId);
  if (template.limitStat !== undefined && limit !== undefined) {
    const max = Math.max(0, limit);
    while (
      next.statuses.filter((s) => s.statusId === instance.statusId).length > max
    ) {
      const oldest = next.statuses.find(
        (s) => s.statusId === instance.statusId,
      )!;
      next = removeStatusInstance(next, oldest, overrideContext);
    }
  }
  return next;
}
