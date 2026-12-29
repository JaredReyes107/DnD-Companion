import type { Ability } from "@/core/entities/rules/ability/ability.types";
import type { StatModel } from "@/core/entities/rules/stats.types";
import type { Predicate } from "@/core/entities/rules/predicate/predicate";

export type Rounding = "floor" | "ceil" | "round" | "trunc";

/** An authored numeric field. A literal keeps data files terse; an Expr makes it homebrew-editable. */
export type Num = number | Expr;

export type Expr =
  // leaves
  | { type: "const"; value: number }
  | { type: "unbounded" }
  | { type: "abilityScore"; ability: Ability }
  | { type: "abilityMod"; ability: Ability }
  | { type: "proficiencyBonus" }
  | { type: "characterLevel" }
  | { type: "classLevel"; classId: string; subclassId?: string }
  | { type: "casterLevel" } // combined multiclass caster level (spell slot table index)
  | { type: "resource"; resourceId: string; field?: "current" | "max" }
  | { type: "hp"; field: "current" | "max" | "temp" }
  | { type: "stat"; stat: StatModel } // unknown during stat resolution (circular)
  // operators
  | { type: "add"; of: Expr[] }
  | { type: "sub"; left: Expr; right: Expr }
  | { type: "mul"; of: Expr[] }
  | { type: "div"; left: Expr; right: Expr; round?: Rounding } // default "floor"
  | { type: "min"; of: Expr[] }
  | { type: "max"; of: Expr[] }
  | { type: "clamp"; value: Expr; min: Expr; max: Expr }
  | { type: "if"; when: Predicate; then: Expr; else: Expr }
  // level-style lookup: largest key <= `by`; below the first key uses `below` (default 0)
  | { type: "table"; by: Expr; steps: Record<string, number>; below?: number }
  // exact-key lookup: unlike `table`, a missing key is UNKNOWN, never clamped or defaulted
  | { type: "lookup"; by: Expr; entries: Record<string, number> }
  // only known while paying
  | { type: "param"; id: string; field?: "value" | "rank" };

export const E = {
  n: (value: number): Expr => ({ type: "const", value }),
  unbounded: (): Expr => ({ type: "unbounded" }),
  pb: (): Expr => ({ type: "proficiencyBonus" }),
  mod: (ability: Ability): Expr => ({ type: "abilityMod", ability }),
  score: (ability: Ability): Expr => ({ type: "abilityScore", ability }),
  charLevel: (): Expr => ({ type: "characterLevel" }),
  classLevel: (classId: string, subclassId?: string): Expr => ({
    type: "classLevel",
    classId,
    subclassId,
  }),
  casterLevel: (): Expr => ({ type: "casterLevel" }),
  resource: (resourceId: string, field?: "current" | "max"): Expr => ({
    type: "resource",
    resourceId,
    field,
  }),
  hp: (field: "current" | "max" | "temp"): Expr => ({ type: "hp", field }),
  stat: (stat: StatModel): Expr => ({ type: "stat", stat }),
  add: (...of: Expr[]): Expr => ({ type: "add", of }),
  sub: (left: Expr, right: Expr): Expr => ({ type: "sub", left, right }),
  mul: (...of: Expr[]): Expr => ({ type: "mul", of }),
  div: (left: Expr, right: Expr, round: Rounding = "floor"): Expr => ({
    type: "div",
    left,
    right,
    round,
  }),
  min: (...of: Expr[]): Expr => ({ type: "min", of }),
  max: (...of: Expr[]): Expr => ({ type: "max", of }),
  clamp: (value: Expr, min: Expr, max: Expr): Expr => ({
    type: "clamp",
    value,
    min,
    max,
  }),
  when: (when: Predicate, then: Expr, otherwise: Expr): Expr => ({
    type: "if",
    when,
    then,
    else: otherwise,
  }),
  table: (by: Expr, steps: Record<number, number>, below = 0): Expr => ({
    type: "table",
    by,
    steps: Object.fromEntries(Object.entries(steps)),
    below,
  }),
  lookup: (by: Expr, entries: Record<number, number>): Expr => ({
    type: "lookup",
    by,
    entries: Object.fromEntries(Object.entries(entries)),
  }),
  param: (id: string, field: "value" | "rank" = "value"): Expr => ({
    type: "param",
    id,
    field,
  }),
};

export const negate = (n: Num): Num =>
  typeof n === "number"
    ? -n
    : { type: "mul", of: [{ type: "const", value: -1 }, n] };
