import { ActionBoard } from "@/core/entities/actions/action-board";
import { ActionDuration } from "@/core/entities/actions/action-duration";
import { ActionEffect } from "@/core/entities/actions/action-instance";
import { PaymentFailure } from "@/core/entities/actions/cost-option";
import { LanguageMode } from "@/core/entities/character/language-state";
import { FeatureGrant } from "@/core/entities/rules/feature-template";
import { AppliedPatch } from "@/core/entities/rules/override/override-template";
import { Comparator } from "@/core/entities/rules/predicate/predicate";
import { ResourceCategory } from "@/core/entities/rules/resource-template";
import { TimingTrigger } from "@/core/entities/rules/trigger";

/** Ids and evaluated values only. `null` means "cannot be resolved". */

export type SourceSegment =
  | { kind: "class"; classId: string; level: number }
  | { kind: "subclass"; subclassId: string; level: number }
  | { kind: "feature"; id: string }
  | { kind: "option"; id: string; poolId: string }
  | { kind: "race"; raceId: string }
  | { kind: "subrace"; subraceId: string }
  | { kind: "background"; backgroundId: string }
  | { kind: "acquisition"; id: string };

export type SourceChainView = SourceSegment[];

export type GrantView =
  | { type: "language"; targetId: string; modes: LanguageMode[] }
  | { type: Exclude<FeatureGrant["type"], "language">; targetId: string };

export type FeatureView = {
  featureId: string;
  tags: string[];
  modeling?: "full" | "partial" | "descriptive";
  grants: GrantView[];
  sources: SourceChainView[];
};

export type DurationView =
  | Exclude<ActionDuration, { kind: "timed" }>
  | { kind: "timed"; minutes: number | null };

export type CostLineView = {
  resource:
    | { kind: "resource"; resourceId: string }
    | { kind: "group"; group: string; minRank?: number; maxRank?: number };
  direction: "spend" | "gain";
  /** Resolved amount: `number` = fixed; `{min,max}` = ranged; `{dependsOn}` = known only once the player picks that cost param (string is the param id, e.g. `"slot"`); `null` = cannot be resolved at all. */
  amount: number | { min: number; max: number } | { dependsOn: string } | null;
};

export type CostOptionView = {
  id: string;
  affordable: boolean;
  failure?: PaymentFailure;
  lines: CostLineView[];
};

export type EffectSummary = {
  type: Exclude<ActionEffect["type"], "convertResource">;
  targetIds: string[];
  amount?: number | null; // resource gains
};

export type ActionView = {
  id: string;
  duration: DurationView;
  boards: ActionBoard[];
  costOptions: CostOptionView[];
  effects: EffectSummary[];
  requirement?: { met: boolean };
  sources: SourceChainView[];
  overrideTrail: AppliedPatch[];
};

export type RechargeView = {
  trigger: TimingTrigger["type"];
  amount: "full" | { kind: "reset" | "delta"; value: number | null };
  when?: { operator: Comparator; value: number | null };
};

export type ResourceView = {
  id: string;
  category: ResourceCategory;
  max: number; // Infinity means unlimited
  current: number;
  recharge: RechargeView[];
  sources: SourceChainView[];
  overrideTrail: AppliedPatch[];
};
