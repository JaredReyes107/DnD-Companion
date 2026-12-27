import { Character } from "@/core/entities/character/Character";
import {
  ModifierInstance,
  ModifierType,
} from "@/core/entities/modifiers/Modifier";
import { RUNE_KNIGHT_ADVANTAGES } from "@/core/data/rules/advantages/by-class/fighter/rune-knight-advantages";
import { RUNE_KNIGHT_MODIFIERS } from "@/core/data/rules/modifiers/by-class/fighter/rune-knight-modifiers";
import { P } from "@/core/entities/rules/predicate/predicate";
import { buildCharacterCheckState } from "@/core/entities/character/check-state";
import { resolveAdvantageState } from "@/core/rules/character/advantage-helper";
import {
  buildEvaluationContext,
  resolveStat,
} from "@/core/systems/stats/stat-resolver";
import { getResourceById } from "@/core/data/registries/resources.registry";
import { getAdvantageTemplateById } from "@/core/data/registries/advantage.registry";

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
  it("migrates Tokens of the Departed as an accumulating resource and CON advantage", () => {
    const resource = getResourceById("soul_trinkets");
    expect(resource.mode).toBe("accumulating");
    expect(resource.initial).toBe(0);
    expect(resource.recharge).toEqual([]);

    const advantage = getAdvantageTemplateById(
      "tokens_of_the_departed_soul_trinkets",
    );
    expect(advantage.nodeIds).toEqual(["savingThrow.CON"]);
    expect(advantage.condition).toEqual(P.resourceAtLeast("soul_trinkets", 1));
  });

  it("Rune Knight passives remain active at 0 charges", () => {
    expect(RUNE_KNIGHT_ADVANTAGES.cloud_rune_passive.condition).toBeUndefined();
    expect(RUNE_KNIGHT_ADVANTAGES.frost_rune_passive.condition).toBeUndefined();
    expect(RUNE_KNIGHT_ADVANTAGES.stone_rune_passive.condition).toBeUndefined();
    expect(RUNE_KNIGHT_ADVANTAGES.storm_rune_passive.condition).toBeUndefined();
    expect(RUNE_KNIGHT_MODIFIERS.fire_rune_tool_pb.condition).toBeUndefined();
  });

  it("homebrew resource-gated advantage is off at 0 charges and on at 1 charge", () => {
    expect(resolveAdvantageState(makeCharacter(1, 0), "deception")).toBe(
      "none",
    );
    expect(resolveAdvantageState(makeCharacter(0, 0), "deception")).toBe(
      "advantage",
    );
  });

  it("homebrew resource-gated modifier is off at 0 charges and on at 1 charge", () => {
    const homebrewModifier: ModifierInstance = {
      id: "homebrew",
      templateId: "homebrew-resource-gated",
      sourceId: "homebrew",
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
        [homebrewModifier],
        buildEvaluationContext(makeCharacter(0, 1)),
      ).finalValue,
    ).toBe(10);
    expect(
      resolveStat(
        "test",
        10,
        [homebrewModifier],
        buildEvaluationContext(makeCharacter(0, 0)),
      ).finalValue,
    ).toBe(12);
  });
});
