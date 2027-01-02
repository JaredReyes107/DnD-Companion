/**
 * A feature scheduled for a class or subclass progression.
 * The object form supports progression-specific applicability.
 */
export type FeatureRef =
  | string
  | { id: string; appliesTo?: "primary" | "multiclass" };

/** Feature schedule keyed by character level. */
export type Progression = Record<number, FeatureRef[]>;
