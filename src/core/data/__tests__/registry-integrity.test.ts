/* eslint-disable @typescript-eslint/no-explicit-any */
import { getResourceRegistry } from "@/core/data/registries/resources.registry";
import { getActionRegistry } from "@/core/data/registries/actions.registry";
import { getModifierRegistry } from "@/core/data/registries/modifiers.registry";
import { getOptionRegistry } from "@/core/data/registries/options.registry";
import { getChoicePoolRegistry } from "@/core/data/registries/choice-pools.registry";
import { getAllClassTemplates } from "@/core/data/registries/classes.registry";
import {
  getFeatureRegistry,
  getFeatureTemplateById,
  validateFeatureGraph,
} from "@/core/data/registries/features.registry";
import { getSubclassRegistry } from "@/core/data/registries/subclasses.registry";
import {
  FeatureGrant,
  FeatureTemplate,
} from "@/core/entities/rules/feature-template";

import { duplicateEffectKeys } from "@/core/rules/validation/action-effects";

const mismatches = (reg: Record<string, { id: string }>) =>
  Object.entries(reg)
    .filter(([k, v]) => k !== v.id)
    .map(([k, v]) => `${k} -> id:${v.id}`);

describe("registry keys equal template ids", () => {
  it("resources", () => expect(mismatches(getResourceRegistry())).toEqual([]));
  it("actions", () => expect(mismatches(getActionRegistry())).toEqual([]));
  it("modifiers", () => expect(mismatches(getModifierRegistry())).toEqual([]));
  it("options", () => expect(mismatches(getOptionRegistry())).toEqual([]));
  it("choice pools", () =>
    expect(mismatches(getChoicePoolRegistry())).toEqual([]));
});

type Granter = { owner: string; grants: FeatureGrant[] };

function collectGranters(): Granter[] {
  const out: Granter[] = [];

  const collectFromProgression = (
    owner: string,
    progression: Record<number, Array<string | { id: string }>> | undefined,
    legacyFeaturesByLevel: Record<number, FeatureTemplate[]> | undefined,
  ) => {
    if (!progression) return;

    for (const refs of Object.values(progression)) {
      for (const ref of refs) {
        const id = typeof ref === "string" ? ref : ref.id;
        const feature =
          Object.values(legacyFeaturesByLevel ?? {})
            .flat()
            .find((legacyFeature) => legacyFeature.id === id) ??
          getFeatureRegistry()[id] ??
          getFeatureTemplateById(id);
        out.push({
          owner: `${owner}:${feature.id}`,
          grants: feature.grants ?? [],
        });
      }
    }
  };

  for (const c of getAllClassTemplates()) {
    collectFromProgression(c.id, c.progression, c.featuresByLevel);
  }
  for (const s of Object.values(getSubclassRegistry())) {
    collectFromProgression(s.id, s.progression, s.featuresByLevel);
  }
  for (const o of Object.values(getOptionRegistry()))
    out.push({
      owner: `option:${o.id}`,
      grants: (o.grants ?? []) as FeatureGrant[],
    });
  return out;
}

function collectFeatureTemplates(): Record<string, FeatureTemplate> {
  const features = { ...getFeatureRegistry() };
  const addFeatures = (templates: FeatureTemplate[] = []) => {
    for (const feature of templates) {
      features[feature.id] ??= feature;
    }
  };

  for (const classTemplate of getAllClassTemplates()) {
    addFeatures(Object.values(classTemplate.featuresByLevel ?? {}).flat());
  }
  for (const subclass of Object.values(getSubclassRegistry())) {
    addFeatures(Object.values(subclass.featuresByLevel ?? {}).flat());
  }

  return features;
}

describe("every grant points at something that exists", () => {
  const granters = collectGranters();
  const registries = {
    resource: getResourceRegistry(),
    action: getActionRegistry(),
    modifier: getModifierRegistry(),
    choice: getChoicePoolRegistry(),
    feature: collectFeatureTemplates(),
  } as const;

  for (const type of [
    "resource",
    "action",
    "modifier",
    "choice",
    "feature",
  ] as const) {
    it(`${type} grants resolve`, () => {
      const missing = granters.flatMap((g) =>
        g.grants
          .filter(
            (x): x is Extract<FeatureGrant, { id: string }> => x.type === type,
          )
          .filter((x) => !(x.id in registries[type]))
          .map((x) => `${g.owner} -> ${type}:${x.id}`),
      );
      expect(missing).toEqual([]);
    });
  }

  it("feature grant graph is acyclic and option feature grants resolve", () => {
    expect(() =>
      validateFeatureGraph(collectFeatureTemplates(), getOptionRegistry()),
    ).not.toThrow();
  });
});

describe("resource templates", () => {
  it("every max is an Expr (no leftover scalingType)", () => {
    for (const [id, r] of Object.entries(getResourceRegistry())) {
      expect((r as any).scalingType).toBeUndefined();
      expect(r.max).toBeDefined();
      expect(typeof (r.max as any).type).toBe("string");
      void id;
    }
  });
});

it("effect keys are unique within each action", () => {
  const bad = Object.entries(getActionRegistry())
    .map(([id, a]) => [id, duplicateEffectKeys(a)] as const)
    .filter(([, d]) => d.length)
    .map(([id, d]) => `${id}: ${d.join(",")}`);
  expect(bad).toEqual([]);
});

describe("movement and sense references", () => {
  const hasNonFiniteNumber = (value: unknown): boolean => {
    if (typeof value === "number") return !Number.isFinite(value);
    if (Array.isArray(value))
      return value.some((entry) => hasNonFiniteNumber(entry));
    if (value && typeof value === "object") {
      return Object.values(value).some((entry) => hasNonFiniteNumber(entry));
    }
    return false;
  };

  it("movement and sense targets are named and have finite values", () => {
    const bad = Object.entries(getModifierRegistry()).flatMap(
      ([id, modifier]) => {
        if (modifier.statModel.type === "movement") {
          if (
            !modifier.statModel.mode.trim() ||
            hasNonFiniteNumber(modifier.value)
          )
            return [id];
        }
        if (modifier.statModel.type === "sense") {
          if (
            !modifier.statModel.sense.trim() ||
            hasNonFiniteNumber(modifier.value)
          )
            return [id];
        }
        return [];
      },
    );

    expect(bad).toEqual([]);
  });

  it("Eagle flight and Stone Rune darkvision use the migrated targets", () => {
    const modifiers = getModifierRegistry();
    expect(modifiers.attunement_eagle_fly).toMatchObject({
      statModel: { type: "movement", mode: "fly" },
      sourceId: "attunement_eagle",
    });
    expect(modifiers.stone_rune_darkvision).toMatchObject({
      statModel: { type: "sense", sense: "darkvision" },
      sourceId: "stone_rune",
    });
  });
});

describe("healing and temporary HP effects", () => {
  const hasFiniteNumbers = (value: unknown): boolean => {
    if (typeof value === "number") return Number.isFinite(value);
    if (Array.isArray(value))
      return value.every((entry) => hasFiniteNumbers(entry));
    if (value && typeof value === "object") {
      return Object.values(value).every((entry) => hasFiniteNumbers(entry));
    }
    return true;
  };

  it("use finite numeric or expression amounts", () => {
    const bad = Object.entries(getActionRegistry()).flatMap(
      ([actionId, action]) =>
        action.effects
          .filter(
            (effect) => effect.type === "heal" || effect.type === "gainTempHp",
          )
          .filter((effect) => !hasFiniteNumbers(effect.amount))
          .map((effect) => `${actionId}:${effect.type}`),
    );
    expect(bad).toEqual([]);
  });

  it("Wholeness of Body spends its resource and heals three times Monk level", () => {
    const action = getActionRegistry().wholeness_of_body;
    expect(action).toBeDefined();
    expect(action.effects).toHaveLength(1);
    expect(action.effects[0]).toMatchObject({
      type: "heal",
      amount: {
        type: "mul",
        of: [
          { type: "classLevel", classId: "monk" },
          { type: "const", value: 3 },
        ],
      },
    });
    expect(
      action.costOptions?.flatMap((option) => option.lines),
    ).toContainEqual(
      expect.objectContaining({
        resource: { resourceId: "wholeness_of_body" },
        delta: -1,
      }),
    );
  });
});
