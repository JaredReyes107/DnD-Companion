import { Character } from "@/core/entities/character/Character";
import {
  buildResourceContext,
  ResourceContext,
  resourceCurrent,
  resourceMax,
  resolvedResource,
} from "./resource-max";
import { evalNum } from "@/core/rules/predicate/evaluate-predicate";

/** Sets `current` (clamped to [0, max]). Unbounded resources track nothing. */
export function setResourceCurrent(
  character: Character,
  id: string,
  current: number,
  ctx: ResourceContext = buildResourceContext(character),
): Character {
  const instance = character.resources[id];
  if (!instance) return character;
  const max = resourceMax(character, id, ctx);
  if (!Number.isFinite(max)) return character;
  const template = resolvedResource(id, ctx);
  if (template?.mode === "accumulating") {
    const initial =
      template.initial === undefined
        ? 0
        : (evalNum(template.initial, ctx) ?? 0);
    const held = Math.min(max, Math.max(0, Math.floor(current)));
    if ((instance.held ?? initial) === held) return character;
    const nextInstance = { ...instance, held };
    delete nextInstance.spent;
    return {
      ...character,
      resources: { ...character.resources, [id]: nextInstance },
    };
  }
  const spent = Math.min(max, Math.max(0, max - current));
  if (spent === instance.spent) return character;
  return {
    ...character,
    resources: { ...character.resources, [id]: { ...instance, spent } },
  };
}

/** amount < 0 spends, > 0 recovers. */
export function applyResourceDelta(
  character: Character,
  id: string,
  amount: number,
  ctx: ResourceContext = buildResourceContext(character),
): Character {
  if (!character.resources[id]) return character;
  return setResourceCurrent(
    character,
    id,
    resourceCurrent(character, id, ctx) + amount,
    ctx,
  );
}
