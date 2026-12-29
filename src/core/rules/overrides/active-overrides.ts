import { getOverrideById } from "@/core/data/registries/overrides.registry";
import { Character } from "@/core/entities/character/Character";
import { OverrideTemplate } from "@/core/entities/rules/override/override-template";
import { getOverridesFromChoices } from "../character/choices-helper";
import { getActiveFeatures } from "../character/features-helper";
import { grantsOfType } from "../shared/grant-filters";

export type OverrideContext = { active: OverrideTemplate[] };

type OverrideContextCacheEntry = {
  featureChoices: Character["featureChoices"];
  acquisitions: Character["acquisitions"];
  extraOverrideIds: readonly string[];
  context: OverrideContext;
};

const overrideContextCache = new WeakMap<
  Character["classes"],
  OverrideContextCacheEntry
>();

const extraOverrideIdsEqual = (
  left: readonly string[],
  right: readonly string[],
): boolean =>
  left.length === right.length &&
  left.every((id, index) => id === right[index]);

export function buildOverrideContext(
  character: Character,
  extraOverrideIds: readonly string[] = [], // table-wide rules; owner decided later
): OverrideContext {
  const cached = overrideContextCache.get(character.classes);

  if (
    cached &&
    cached.featureChoices === character.featureChoices &&
    cached.acquisitions === character.acquisitions &&
    extraOverrideIdsEqual(cached.extraOverrideIds, extraOverrideIds)
  ) {
    return cached.context;
  }

  const ids = new Set<string>([
    ...getActiveFeatures(character).flatMap((f) =>
      grantsOfType(f.grants, "override").map((g) => g.id),
    ),
    ...getOverridesFromChoices(character),
    ...extraOverrideIds,
  ]);
  const context = { active: [...ids].map(getOverrideById) };

  overrideContextCache.set(character.classes, {
    featureChoices: character.featureChoices,
    acquisitions: character.acquisitions,
    extraOverrideIds: [...extraOverrideIds],
    context,
  });

  return context;
}
