import { resolveInCombat, resolveStat } from "./stat-resolver";
import {
  ModifierInstance,
  ModifierType,
} from "../../entities/modifiers/Modifier";
import { P } from "@/core/entities/rules/predicate/predicate";
import { Character } from "../../entities/character/Character";
import {
  matchesStatTarget,
  serializeStatModel,
} from "@/core/rules/shared/stat-targeting";
import { BARBARIAN_MODIFIERS } from "@/core/data/rules/modifiers/by-class/barbarian/barbarian-modifiers";
import { RUNE_KNIGHT_MODIFIERS } from "@/core/data/rules/modifiers/by-class/fighter/rune-knight-modifiers";
import { TOTEM_WARRIOR_OPTIONS } from "@/core/data/rules/options/barbarian/totem-warrior-options";
import { RUNE_KNIGHT_OPTIONS } from "@/core/data/rules/options/fighter/rune-knight-options";

const withHp = (currentHP: number) => ({
  character: {
    hitPoints: { currentHP, currentMaximumHP: 30, temporalHP: 0 },
  } as Character,
});
const none = { character: {} as Character };

// Minimal valid ModifierInstance — statModel replaces the old statId primitive.
function mod(
  overrides: Partial<ModifierInstance> & { id: string },
): ModifierInstance {
  return {
    templateId: "test-template",
    sourceId: "test-source",
    statModel: { type: "derived", key: "ac" },
    type: ModifierType.ADDITIVE,
    value: 0,
    priority: 300,
    ...overrides,
  };
}

describe("StatResolver", () => {
  it("migrates Eagle flight and Stone Rune darkvision", () => {
    const eagle = BARBARIAN_MODIFIERS.attunement_eagle_fly;
    expect(eagle.statModel).toEqual({ type: "movement", mode: "fly" });
    expect(eagle.type).toBe(ModifierType.SET);
    expect(eagle.condition).toEqual(P.status("raging"));
    expect(TOTEM_WARRIOR_OPTIONS.attunement_eagle.grants).toContainEqual({
      type: "modifier",
      id: "attunement_eagle_fly",
    });

    const darkvision = RUNE_KNIGHT_MODIFIERS.stone_rune_darkvision;
    expect(darkvision.statModel).toEqual({
      type: "sense",
      sense: "darkvision",
    });
    expect(darkvision.type).toBe(ModifierType.FLOOR);
    expect(darkvision.value).toBe(120);
    expect(RUNE_KNIGHT_OPTIONS.stone_rune.grants).toContainEqual({
      type: "modifier",
      id: "stone_rune_darkvision",
    });
  });

  it("serializes and matches movement and sense stat models exactly", () => {
    const fly = { type: "movement" as const, mode: "fly" };
    const darkvision = { type: "sense" as const, sense: "darkvision" };

    expect(serializeStatModel(fly)).toBe("movement:fly");
    expect(serializeStatModel(darkvision)).toBe("sense:darkvision");
    expect(matchesStatTarget(fly, fly, {})).toBe(true);
    expect(matchesStatTarget(darkvision, darkvision, {})).toBe(true);
    expect(matchesStatTarget(fly, { type: "movement", mode: "swim" }, {})).toBe(
      false,
    );
  });

  it("resolves open movement targets independently and defaults them to zero", () => {
    const character = {
      id: "tier-test",
      baseAbilityScores: {
        STR: 10,
        DEX: 10,
        CON: 10,
        INT: 10,
        WIS: 10,
        CHA: 10,
      },
      baseMaximumHP: 10,
      baseSpeed: 30,
      hitPoints: { currentHP: 10, currentMaximumHP: 10, temporalHP: 0 },
      classes: { order: [], byId: {} },
      checks: {
        proficiencies: new Set<string>(),
        derivedProficiencies: new Set<string>(),
        abilityOverrides: {},
        advantageStackingRule: "raw",
        passiveAdvantageInstances: {},
      },
      languages: {},
      resources: {},
      statModifiers: {},
      featureChoices: {},
      combatState: {
        runtimeModifiers: {
          swim: {
            modifier: mod({
              id: "swim",
              statModel: { type: "movement", mode: "swim" },
              type: ModifierType.SET,
              value: 20,
            }),
          },
          fly: {
            modifier: mod({
              id: "fly",
              statModel: { type: "movement", mode: "fly" },
              type: ModifierType.SET,
              value: 0,
              templateId: "fly-template",
            }),
          },
          flyDependsOnSwim: {
            modifier: mod({
              id: "flyDependsOnSwim",
              statModel: { type: "movement", mode: "fly" },
              type: ModifierType.ADDITIVE,
              value: 5,
            }),
          },
        },
      },
    } as unknown as Character;

    const combatState = character.combatState!;
    const resolved = resolveInCombat(character, {
      id: "encounter",
      currentRound: 1,
      currentTurnIndex: 0,
      participants: { [character.id]: combatState },
    });

    expect(resolved.stats.get("movement:fly")?.finalValue).toBe(5);
  });

  it("should return base value when no modifiers exist", () => {
    const result = resolveStat("ac", 10, [], none);
    expect(result.finalValue).toBe(10);
  });

  it("should process standard ADDITIVE modifiers", () => {
    const modifiers: ModifierInstance[] = [
      mod({ id: "1", effectId: "shield", value: 2 }),
      mod({ id: "2", effectId: "ring", value: 1 }),
    ];
    const result = resolveStat("ac", 10, modifiers, none);
    expect(result.finalValue).toBe(13);
  });

  it("should process modifiers in correct priority order (SET → MULTIPLY → ADD)", () => {
    // Base 10 → SET 15 → MULTIPLY *2 (30) → ADD +2 (32)
    const modifiers: ModifierInstance[] = [
      mod({
        id: "1",
        effectId: "add",
        type: ModifierType.ADDITIVE,
        priority: 300,
        value: 2,
      }),
      mod({
        id: "2",
        effectId: "set",
        type: ModifierType.SET,
        priority: 100,
        value: 15,
      }),
      mod({
        id: "3",
        effectId: "mult",
        type: ModifierType.MULTIPLICATIVE,
        priority: 200,
        value: 2,
      }),
    ];

    const result = resolveStat("ac", 10, modifiers);
    expect(result.finalValue).toBe(32);
  });

  it("should filter out modifiers whose conditions evaluate to false", () => {
    const modifiers: ModifierInstance[] = [
      mod({
        id: "1",
        effectId: "situational_bonus",
        value: 5,
        condition: P.hpBelow(10),
      }),
      mod({ id: "2", effectId: "permanent_bonus", value: 2 }),
    ];

    // HP is 20 (above threshold) — situational bonus does NOT apply.
    expect(resolveStat("ac", 10, modifiers, withHp(20)).finalValue).toBe(12);

    // HP is 5 (below threshold) — situational bonus DOES apply.
    expect(resolveStat("ac", 10, modifiers, withHp(5)).finalValue).toBe(17);
  });
});
