import { getDefenseTemplateById } from "@/core/data/registries/defenses.registry";
import { getStatusTemplateById } from "@/core/data/registries/status.registry";
import { Character } from "@/core/entities/character/Character";
import {
  DamageType,
  EffectivenessType,
} from "@/core/entities/rules/damage-types";
import { isSatisfied } from "@/core/rules/predicate/evaluate-predicate";
import { resolveGrants } from "@/core/rules/character/resolve-grants";

const DAMAGE_TYPES: DamageType[] = [
  "Bludgeoning",
  "Piercing",
  "Slashing",
  "Acid",
  "Cold",
  "Fire",
  "Force",
  "Lightning",
  "Necrotic",
  "Radiant",
  "Thunder",
  "Poison",
  "Psychic",
  "None",
];

export function combineDamageDefenses(
  defenses: EffectivenessType[],
): EffectivenessType {
  if (defenses.includes("Immune")) return "Immune";

  const resistanceCount = defenses.filter((d) => d === "Resistant").length;
  const vulnerabilityCount = defenses.filter((d) => d === "Vulnerable").length;
  const net = resistanceCount - vulnerabilityCount;
  if (net > 0) return "Resistant";
  if (net < 0) return "Vulnerable";
  return "Neutral";
}

export function resolveDefenses(
  character: Character,
): Record<DamageType, EffectivenessType> {
  const effects = new Map<DamageType, EffectivenessType[]>();
  for (const damageType of DAMAGE_TYPES) effects.set(damageType, []);

  const addDefense = (id: string): void => {
    const template = getDefenseTemplateById(id);
    if (
      template.condition &&
      !isSatisfied(template.condition, { character }, "closed")
    ) {
      return;
    }

    for (const damageType of template.damageTypes ?? []) {
      const kind =
        template.kind === "resistance"
          ? "Resistant"
          : template.kind === "immunity"
            ? "Immune"
            : template.kind === "vulnerability"
              ? "Vulnerable"
              : undefined;
      if (kind) effects.get(damageType)!.push(kind);
    }
  };

  for (const resolved of resolveGrants(character)) {
    if (resolved.grant.type === "defense") addDefense(resolved.grant.id);
  }

  for (const instance of character.combatState?.statuses ?? []) {
    const template = getStatusTemplateById(instance.statusId);
    for (const grant of template.grants ?? []) {
      if (grant.type === "defense") addDefense(grant.id);
    }
  }

  return Object.fromEntries(
    DAMAGE_TYPES.map((damageType) => [
      damageType,
      combineDamageDefenses(effects.get(damageType) ?? []),
    ]),
  ) as Record<DamageType, EffectivenessType>;
}
