import { getActionById } from "@/core/data/registries/actions.registry";
import { Character } from "@/core/entities/character/Character";
import {
  CostOption,
  CostLine,
  ParamDef,
} from "@/core/entities/actions/cost-option";
import { ActionEffect } from "@/core/entities/actions/action-instance";
import { Expr, Num } from "@/core/entities/rules/expr/expr";
import { buildResourceContext } from "../character/resource-max";
import { resolveGrants } from "../character/resolve-grants";
import { resolveCostChoices } from "../costs/resolve-cost-choices";
import { resolveTemplateWith } from "../overrides/resolve-template";
import { buildOverrideContext } from "../overrides/active-overrides";
import { evalNum } from "../predicate/evaluate-predicate";
import { isSatisfied } from "../predicate/evaluate-predicate";
import { describeChain } from "./describe-chain";
import {
  ActionView,
  CostLineView,
  CostOptionView,
  DurationView,
  EffectSummary,
  SourceChainView,
} from "./inspection.types";

const findParamId = (value: Num): string | undefined => {
  if (typeof value === "number") return undefined;
  const findInExpr = (expr: Expr): string | undefined => {
    switch (expr.type) {
      case "param":
        return expr.id;
      case "add":
      case "mul":
        return expr.of.map(findInExpr).find((id) => id !== undefined);
      case "sub":
        return findInExpr(expr.left) ?? findInExpr(expr.right);
      case "div":
        return findInExpr(expr.left) ?? findInExpr(expr.right);
      case "min":
      case "max":
        return expr.of.map(findInExpr).find((id) => id !== undefined);
      case "clamp":
        return (
          findInExpr(expr.value) ?? findInExpr(expr.min) ?? findInExpr(expr.max)
        );
      case "if":
        return findInExpr(expr.then) ?? findInExpr(expr.else);
      case "lookup":
        return findInExpr(expr.by);
      case "table":
        return findInExpr(expr.by);
      default:
        return undefined;
    }
  };
  return findInExpr(value);
};

const resolveAmount = (
  value: Num,
  ctx: ReturnType<typeof buildResourceContext>,
  ranges: Array<{ id: string; min: number; max: number }>,
): number | { min: number; max: number } | { dependsOn: string } | null => {
  const evaluated = evalNum(value, ctx);
  if (evaluated !== undefined) return evaluated;

  const paramId = findParamId(value);
  if (!paramId) return null;

  const range = ranges.find((item) => item.id === paramId);
  return range ? { min: range.min, max: range.max } : { dependsOn: paramId };
};

const findParam = (option: CostOption, paramId: string): ParamDef | undefined =>
  option.params?.find((param) => param.id === paramId);

const resolveResource = (
  line: CostLine,
  option: CostOption,
  params: Record<
    string,
    { kind: "range"; value: number } | { kind: "resource"; resourceId: string }
  >,
  ctx: ReturnType<typeof buildResourceContext>,
): CostLineView["resource"] => {
  if ("resourceId" in line.resource) {
    return { kind: "resource", resourceId: line.resource.resourceId };
  }

  const chosen = params[line.resource.param];
  if (chosen?.kind === "resource") {
    return { kind: "resource", resourceId: chosen.resourceId };
  }

  const param = findParam(option, line.resource.param);
  if (!param || param.kind !== "resource") {
    return { kind: "group", group: line.resource.param };
  }

  const minRank =
    param.minRank === undefined ? undefined : evalNum(param.minRank, ctx);
  const maxRank =
    param.maxRank === undefined ? undefined : evalNum(param.maxRank, ctx);

  return {
    kind: "group",
    group: param.group,
    ...(minRank === undefined ? {} : { minRank }),
    ...(maxRank === undefined ? {} : { maxRank }),
  };
};

const resolveCostLine = (
  line: CostLine,
  option: CostOption,
  choice: ReturnType<typeof resolveCostChoices>[number],
  ctx: ReturnType<typeof buildResourceContext>,
): CostLineView => {
  const evaluated = evalNum(line.delta, ctx);
  const amount =
    evaluated !== undefined
      ? evaluated
      : resolveAmount(line.delta, ctx, choice.ranges);
  const direction =
    evaluated !== undefined
      ? evaluated < 0
        ? "spend"
        : "gain"
      : typeof line.delta === "number"
        ? line.delta < 0
          ? "spend"
          : "gain"
        : line.delta.type === "mul" &&
            line.delta.of.some(
              (expr) => expr.type === "const" && expr.value < 0,
            )
          ? "spend"
          : "gain";

  return {
    resource: resolveResource(line, option, choice.params, ctx),
    direction,
    amount:
      typeof amount === "number" && amount < 0 ? Math.abs(amount) : amount,
  };
};

const effectSummary = (
  effect: ActionEffect,
  ctx: ReturnType<typeof buildResourceContext>,
): EffectSummary => {
  switch (effect.type) {
    case "modifyResource":
      return {
        type: "modifyResource",
        targetIds: [effect.resourceId],
        amount: evalNum(effect.amount, ctx) ?? null,
      };
    case "applyStatus":
      return { type: "applyStatus", targetIds: [effect.statusId] };
    case "applyModifier":
      return { type: "applyModifier", targetIds: effect.modifiers };
    case "applyAdvantage":
      return { type: "applyAdvantage", targetIds: effect.nodeIds };
    case "endEffects":
      return {
        type: "endEffects",
        targetIds: [...(effect.statusIds ?? []), ...(effect.sourceIds ?? [])],
      };
    case "heal":
      return {
        type: "heal",
        targetIds: [],
        amount: evalNum(effect.amount, ctx) ?? null,
      };
    case "gainTempHp":
      return {
        type: "gainTempHp",
        targetIds: [],
        amount: evalNum(effect.amount, ctx) ?? null,
      };
    case "convertResource":
      throw new Error(
        "convertResource effects are normalized into costOptions",
      );
  }
};

const durationView = (
  template: ReturnType<typeof getActionById>,
  ctx: ReturnType<typeof buildResourceContext>,
): DurationView => {
  if (template.duration.kind !== "timed") return template.duration;
  return {
    kind: "timed",
    minutes: evalNum(template.duration.minutes, ctx) ?? null,
  };
};

export const buildActionView = (
  character: Character,
  id: string,
): ActionView => {
  const overrideContext = buildOverrideContext(character);
  const resolved = resolveTemplateWith("action", id, overrideContext);
  const template = resolved.template;
  const ctx = buildResourceContext(character);
  const choices = template.costOptions
    ? resolveCostChoices(character, template.costOptions, ctx)
    : [];
  const optionsById = new Map(
    (template.costOptions ?? []).map((option) => [option.id, option]),
  );

  const costOptions: CostOptionView[] = choices.map((choice) => {
    const option = optionsById.get(choice.optionId);
    return {
      id: choice.optionId,
      affordable: choice.affordable,
      ...(choice.failure ? { failure: choice.failure } : {}),
      lines: (option?.lines ?? []).map((line) =>
        resolveCostLine(line, option!, choice, ctx),
      ),
    };
  });

  const effects = template.effects
    .filter(
      (effect): effect is Exclude<ActionEffect, { type: "convertResource" }> =>
        effect.type !== "convertResource",
    )
    .map((effect) => effectSummary(effect, ctx));

  const sources: SourceChainView[] = resolveGrants(character)
    .filter(
      (resolvedGrant) =>
        resolvedGrant.grant.type === "action" && resolvedGrant.grant.id === id,
    )
    .map((resolvedGrant) => describeChain(resolvedGrant.chain));

  return {
    id,
    duration: durationView(template, ctx),
    boards: template.boards,
    costOptions,
    effects,
    ...(template.requires
      ? { requirement: { met: isSatisfied(template.requires, ctx) } }
      : {}),
    sources,
    overrideTrail: resolved.trail,
  };
};
