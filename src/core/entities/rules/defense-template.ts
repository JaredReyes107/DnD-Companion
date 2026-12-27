import { DamageType } from "./damage-types";
import { Predicate } from "./predicate/predicate";

export type DefenseKind =
  | "resistance"
  | "immunity"
  | "vulnerability"
  | "conditionImmunity";

export type DefenseTemplate = {
  id: string;
  kind: DefenseKind;
  damageTypes?: DamageType[];
  statusIds?: string[];
  condition?: Predicate;
};
