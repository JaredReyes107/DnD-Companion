import { Character } from "@/core/entities/character/Character";
import {
  ModifierTemplate,
  ModifierInstance,
  ModifierValue,
  ModifierType,
} from "@/core/entities/modifiers/Modifier";
import { DEFAULT_MODIFIER_PRIORITY } from "../modifiers/stacking";
import {
  getModifierTemplateById,
  lookupModifierTemplate,
} from "@/core/data/registries/modifiers.registry";
import { getGrantPaths } from "./features-helper";
import * as Crypto from "expo-crypto";
import { ResolvedBase } from "@/core/entities/rules/resolved-base";
import { getRawBase } from "./abilities-modifiers";
import { ExprContext, evaluateExpr } from "../predicate/evaluate-predicate";
import { StatModel } from "@/core/entities/rules/stats.types";
import {
  OverrideContext,
  buildOverrideContext,
} from "../overrides/active-overrides";
import { resolveTemplateWith } from "../overrides/resolve-template";

const NEUTRAL: Record<ModifierType, number> = {
  [ModifierType.ADDITIVE]: 0,
  [ModifierType.MULTIPLICATIVE]: 1,
  [ModifierType.SET]: 0,
  [ModifierType.FLOOR]: -1e9,
  [ModifierType.CAP]: 1e9,
};

function evaluateValue(
  v: ModifierValue,
  ctx: ExprContext,
  type: ModifierType,
): number {
  if (typeof v === "number") return v;
  return evaluateExpr(v, ctx) ?? NEUTRAL[type];
}
function evaluatePriority(
  t: ModifierTemplate,
  ctx: ExprContext,
  fallback: number,
): number {
  if (t.priority === undefined) return fallback;
  return typeof t.priority === "number"
    ? t.priority
    : (evaluateExpr(t.priority, ctx) ?? fallback);
}

export function instantiateModifier(
  template: ModifierTemplate,
  character: Character,
  sourceId: string,
  overrideContext: OverrideContext = buildOverrideContext(character),
): ModifierInstance {
  const ctx: ExprContext = { character, resolved: getRawBase(character) };
  const resolvedTemplate = resolveTemplateWith(
    "modifier",
    template.id,
    overrideContext,
  ).template;
  return {
    id: Crypto.randomUUID(),
    templateId: resolvedTemplate.id,
    sourceId,
    statModel: resolvedTemplate.statModel,
    type: resolvedTemplate.type,
    value: evaluateValue(resolvedTemplate.value, ctx, resolvedTemplate.type),
    priority: evaluatePriority(
      resolvedTemplate,
      ctx,
      DEFAULT_MODIFIER_PRIORITY[resolvedTemplate.type],
    ),
    condition: resolvedTemplate.condition,
    effectId: resolvedTemplate.effectId,
    tags: resolvedTemplate.tags,
  };
}

export function refreshModifierInstance(
  instance: ModifierInstance,
  character: Character,
  resolved: ResolvedBase,
  targetNodeId?: string,
  overrideContext: OverrideContext = buildOverrideContext(character),
  resolveStat?: (stat: StatModel) => number | undefined,
): ModifierInstance {
  const template = lookupModifierTemplate(instance.templateId);
  if (!template) return instance;
  const resolvedTemplate = resolveTemplateWith(
    "modifier",
    template.id,
    overrideContext,
  ).template;
  const ctx: ExprContext = {
    character,
    resolved,
    targetNodeId,
    resolveStat,
  };
  return {
    ...instance,
    value: evaluateValue(resolvedTemplate.value, ctx, resolvedTemplate.type),
    priority: evaluatePriority(resolvedTemplate, ctx, instance.priority),
  };
}

export function buildCharacterPassiveModifiers(
  character: Character,
): Record<string, ModifierInstance> {
  const nextModifiers: Record<string, ModifierInstance> = {};
  const overrideContext = buildOverrideContext(character);

  for (const resolved of getGrantPaths(character)) {
    if (resolved.grant.type !== "modifier") continue;

    const template = getModifierTemplateById(resolved.grant.id);
    if (nextModifiers[template.id]) continue;

    nextModifiers[template.id] = instantiateModifier(
      template,
      character,
      resolved.grant.id,
      overrideContext,
    );
  }

  return nextModifiers;
}
