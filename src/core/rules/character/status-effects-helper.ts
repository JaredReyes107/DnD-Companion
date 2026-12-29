import { Character } from "@/core/entities/character/Character";
import { ModifierInstance } from "@/core/entities/modifiers/Modifier";
import { AdvantageInstance } from "@/core/entities/rules/advantage/advantage-instance";
import { getModifierTemplateById } from "@/core/data/registries/modifiers.registry";
import { instantiateModifier } from "./modifiers-helper";
import { grantsOfType } from "@/core/rules/shared/grant-filters";
import { expandAdvantageTemplate } from "@/core/data/registries/advantage.registry";
import {
  OverrideContext,
  buildOverrideContext,
} from "@/core/rules/overrides/active-overrides";
import { resolveTemplateWith } from "@/core/rules/overrides/resolve-template";

// A Set: conditions don't stack. Grappled from two sources is still one grapple.
function activeStatusIds(character: Character): Set<string> {
  return new Set(
    (character.combatState?.statuses ?? []).map((s) => s.statusId),
  );
}

export function getStatusModifierInstances(
  character: Character,
  overrideContext: OverrideContext = buildOverrideContext(character),
): ModifierInstance[] {
  const out: ModifierInstance[] = [];
  for (const statusId of activeStatusIds(character)) {
    for (const g of grantsOfType(
      resolveTemplateWith("status", statusId, overrideContext).template.grants,
      "modifier",
    )) {
      out.push(
        instantiateModifier(
          getModifierTemplateById(g.id),
          character,
          `status:${statusId}`,
        ),
      );
    }
  }
  return out;
}

export function getStatusAdvantageInstances(
  character: Character,
  overrideContext: OverrideContext = buildOverrideContext(character),
): AdvantageInstance[] {
  const out: AdvantageInstance[] = [];
  for (const statusId of activeStatusIds(character)) {
    for (const g of grantsOfType(
      resolveTemplateWith("status", statusId, overrideContext).template.grants,
      "advantage",
    )) {
      for (const a of expandAdvantageTemplate(g.id, `status:${statusId}`)) {
        out.push({
          id: `status:${statusId}:${a.nodeId}:${a.polarity}`,
          nodeId: a.nodeId,
          polarity: a.polarity,
          sourceId: a.sourceId,
          condition: a.condition,
        });
      }
    }
  }
  return out;
}
