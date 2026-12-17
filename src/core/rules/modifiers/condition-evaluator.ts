import { Condition } from "@/core/entities/modifiers/Condition";
import {
  PredicateContext,
  isSatisfied,
} from "@/core/rules/predicate/evaluate-predicate";

export type EvaluationContext = PredicateContext & {
  resolveResource: (
    resourceId: string,
    field: "current" | "max",
  ) => number | undefined;
};

export function evaluateCondition(
  condition: Condition | undefined,
  ctx: EvaluationContext,
): boolean {
  return isSatisfied(condition, ctx, "open");
}
