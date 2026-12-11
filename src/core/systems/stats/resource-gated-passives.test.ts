import { Character } from "@/core/entities/character/Character";
import {
  ModifierInstance,
  ModifierType,
} from "@/core/entities/modifiers/Modifier";
import { P } from "@/core/entities/rules/predicate/predicate";
import { buildCharacterCheckState } from "@/core/entities/character/check-state";
import { resolveAdvantageState } from "@/core/rules/character/advantage-helper";
import {
  buildEvaluationContext,
  resolveStat,
} from "@/core/systems/stats/stat-resolver";

const makeCharacter = (cloudSpent: number, fireSpent: number): Character =>
  ({
    id: "rune-fighter",
    classes: {
      order: ["c0"],
      byId: {
        c0: { classId: "fighter", level: 3, subclassId: "rune_knight" },
      },
    },
    resources: {
      cloud_rune: { resourceId: "cloud_rune", spent: cloudSpent },
      fire_rune: { resourceId: "fire_rune", spent: fireSpent },
    },
    acquisitions: {},
    featureChoices: {},
    checks: {
      ...buildCharacterCheckState(),
      passiveAdvantageInstances: {
        cloud: {
          id: "cloud",
          nodeId: "deception",
          polarity: "advantage",
          sourceId: "cloud_rune",
          condition: P.resourceAtLeast("cloud_rune", 1),
        },
      },
    },
  }) as unknown as Character;

describe("resource-gated passives", () => {
  it("Cloud Rune advantage is off at 0 charges and on at 1 charge", () => {
    expect(resolveAdvantageState(makeCharacter(1, 0), "deception")).toBe(
      "none",
    );
    expect(resolveAdvantageState(makeCharacter(0, 0), "deception")).toBe(
      "advantage",
    );
  });

  it("Fire Rune bonus is off at 0 charges and on at 1 charge", () => {
    const fireModifier: ModifierInstance = {
      id: "fire",
      templateId: "fire-rune",
      sourceId: "fire_rune",
      statModel: { type: "check", nodeId: "tool.root" },
      type: ModifierType.ADDITIVE,
      value: 2,
      priority: 300,
      condition: P.resourceAtLeast("fire_rune", 1),
    };

    expect(
      resolveStat(
        "test",
        10,
        [fireModifier],
        buildEvaluationContext(makeCharacter(0, 1)),
      ).finalValue,
    ).toBe(10);
    expect(
      resolveStat(
        "test",
        10,
        [fireModifier],
        buildEvaluationContext(makeCharacter(0, 0)),
      ).finalValue,
    ).toBe(12);
  });
});
