import { getFeatureTemplateById } from "@/core/data/registries/features.registry";
import { Character } from "@/core/entities/character/Character";
import { FeatureGrant } from "@/core/entities/rules/feature-template";
import { ResolvedGrant } from "@/core/entities/rules/grantor";
import { resolveGrants } from "../character/resolve-grants";
import { describeChain } from "./describe-chain";
import { FeatureView, GrantView, SourceChainView } from "./inspection.types";

const originRank = (
  sources: SourceChainView[],
  featureSource: string,
): number => {
  if (
    sources.some((chain) =>
      chain.some((segment) => segment.kind === "subclass"),
    )
  ) {
    return 1;
  }
  if (
    sources.some((chain) => chain.some((segment) => segment.kind === "option"))
  ) {
    return 2;
  }
  if (
    sources.some((chain) =>
      chain.some((segment) => segment.kind === "acquisition"),
    )
  ) {
    return 3;
  }
  if (
    sources.some((chain) => chain.some((segment) => segment.kind === "class"))
  ) {
    return 0;
  }

  switch (featureSource) {
    case "race":
      return 4;
    case "feat":
      return 5;
    case "background":
      return 6;
    default:
      return 7;
  }
};

const unlockLevel = (
  sources: SourceChainView[],
  templateLevel: number | undefined,
): number => {
  const progressionLevels = sources.flatMap((chain) =>
    chain
      .filter(
        (
          segment,
        ): segment is
          | { kind: "class"; classId: string; level: number }
          | { kind: "subclass"; subclassId: string; level: number } =>
          segment.kind === "class" || segment.kind === "subclass",
      )
      .map((segment) => segment.level),
  );

  return progressionLevels.length > 0
    ? Math.min(...progressionLevels)
    : (templateLevel ?? 0);
};

const grantView = (grant: FeatureGrant): GrantView => {
  if (grant.type === "language") {
    return { type: "language", targetId: grant.nodeId, modes: grant.modes };
  }
  if (grant.type === "proficiency") {
    return { type: "proficiency", targetId: grant.nodeId };
  }
  return { type: grant.type, targetId: grant.id };
};

const addFeature = (
  features: Map<string, FeatureView>,
  resolved: ResolvedGrant,
): void => {
  if (resolved.grant.type !== "feature") {
    return;
  }

  const featureId = resolved.grant.id;
  const source = describeChain(resolved.chain);
  const existing = features.get(featureId);

  if (existing) {
    existing.sources.push(source);
    return;
  }

  const template = getFeatureTemplateById(featureId);
  features.set(featureId, {
    featureId,
    tags: template.tags ?? [],
    modeling: template.modeling,
    grants: (template.grants ?? []).map(grantView),
    sources: [source],
  });
};

export const buildFeatureList = (character: Character): FeatureView[] => {
  const features = new Map<string, FeatureView>();

  for (const resolved of resolveGrants(character)) {
    addFeature(features, resolved);
  }

  return [...features.values()].sort((left, right) => {
    const leftTemplate = getFeatureTemplateById(left.featureId);
    const rightTemplate = getFeatureTemplateById(right.featureId);
    const originDifference =
      originRank(left.sources, leftTemplate.source) -
      originRank(right.sources, rightTemplate.source);

    if (originDifference !== 0) {
      return originDifference;
    }

    const levelDifference =
      unlockLevel(left.sources, leftTemplate.level) -
      unlockLevel(right.sources, rightTemplate.level);

    if (levelDifference !== 0) {
      return levelDifference;
    }

    return left.featureId.localeCompare(right.featureId);
  });
};
