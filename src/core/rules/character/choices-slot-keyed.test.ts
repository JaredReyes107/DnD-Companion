import { CharacterClasses } from "@/core/entities/character/character-classes";
import { Character } from "@/core/entities/character/Character";
import { registerHomebrewClass } from "@/core/data/registries/classes.registry";
import { registerHomebrewFeature } from "@/core/data/registries/features.registry";
import { registerHomebrewOption } from "@/core/data/registries/options.registry";
import { registerHomebrewPool } from "@/core/data/registries/choice-pools.registry";
import { getChoicePoolById } from "@/core/data/registries/choice-pools.registry";
import {
  bootstrapFeatureChoices,
  getTotalPicksForPool,
  getUnfilledChoices,
} from "./choices-helper";

const POOL_ID = "s22_shared_styles";
const OPT_ARCHERY = "s22_opt_archery";
const OPT_DEFENSE = "s22_opt_defense";

function makeCharacter(classes: CharacterClasses): Character {
  return { classes, featureChoices: {} } as Character;
}

function registerClassWithPool(classId: string, featureIds: string[]): void {
  registerHomebrewClass({
    id: classId,
    hitDie: 10,
    primaryAbilities: ["STR"],
    savingThrows: ["STR", "CON"],
    progression: Object.fromEntries(
      featureIds.map((id, index) => [index + 1, [id]]),
    ),
  });

  for (const id of featureIds) {
    registerHomebrewFeature({
      id,
      source: "class",
      grants: [{ type: "choice", id: POOL_ID, picks: 1 }],
    });
  }
}

beforeAll(() => {
  registerHomebrewPool({
    id: POOL_ID,
    sourceId: "s22_test",
    classId: "fighter",
    selectionTrigger: { type: "levelUp" },
    optionIds: [OPT_ARCHERY, OPT_DEFENSE],
    picksAtLevel: {},
    allowDuplicates: false,
  });
  registerHomebrewOption({ id: OPT_ARCHERY, poolIds: [POOL_ID] });
  registerHomebrewOption({ id: OPT_DEFENSE, poolIds: [POOL_ID] });
});

describe("S22: slot-keyed ChoiceInstance", () => {
  it("keys the same pool once per class slot (Fighter/Paladin multiclass)", () => {
    registerClassWithPool("s22_fighter", ["s22_fighter_style"]);
    registerClassWithPool("s22_paladin", ["s22_paladin_style"]);

    const character = makeCharacter({
      order: ["c0", "c1"],
      byId: {
        c0: { classId: "s22_fighter", level: 1 },
        c1: { classId: "s22_paladin", level: 1 },
      },
    });

    const choices = bootstrapFeatureChoices(character);

    expect(Object.keys(choices)).toEqual([
      "class:c0/s22_shared_styles",
      "class:c1/s22_shared_styles",
    ]);
    expect(choices["class:c0/s22_shared_styles"].poolId).toBe(POOL_ID);
    expect(choices["class:c1/s22_shared_styles"].poolId).toBe(POOL_ID);
  });

  it("sums picks from two grants into one key (Champion's second style)", () => {
    registerClassWithPool("s22_champion", ["s22_style_one", "s22_style_two"]);

    const character = makeCharacter({
      order: ["c0"],
      byId: { c0: { classId: "s22_champion", level: 2 } },
    });

    const choices = bootstrapFeatureChoices(character);

    expect(Object.keys(choices)).toEqual(["class:c0/s22_shared_styles"]);
    expect(getTotalPicksForPool(character, "class:c0", POOL_ID)).toBe(2);
    expect(getChoicePoolById(POOL_ID).allowDuplicates).toBe(false);
  });

  it("never overwrites existing selections", () => {
    registerClassWithPool("s22_keep", ["s22_keep_style"]);

    const seeded = {
      ...makeCharacter({
        order: ["c0"],
        byId: { c0: { classId: "s22_keep", level: 1 } },
      }),
      featureChoices: {
        "class:c0/s22_shared_styles": {
          poolId: POOL_ID,
          selectedOptionIds: [OPT_ARCHERY],
        },
      },
    } as Character;

    const choices = bootstrapFeatureChoices(seeded);

    expect(choices["class:c0/s22_shared_styles"].selectedOptionIds).toEqual([
      OPT_ARCHERY,
    ]);
  });

  it("rekeys a legacy pool selection to the first resolved scope", () => {
    registerClassWithPool("s23_legacy", ["s23_legacy_style"]);

    const seeded = {
      ...makeCharacter({
        order: ["c0"],
        byId: { c0: { classId: "s23_legacy", level: 1 } },
      }),
      featureChoices: {
        [POOL_ID]: {
          poolId: POOL_ID,
          selectedOptionIds: [OPT_DEFENSE],
        },
      },
    } as Character;

    const choices = bootstrapFeatureChoices(seeded);

    expect(choices).toEqual({
      "class:c0/s22_shared_styles": {
        poolId: POOL_ID,
        selectedOptionIds: [OPT_DEFENSE],
      },
    });
  });

  it("reports unfilled picks per key", () => {
    registerClassWithPool("s22_unfilled", ["s22_unfilled_style"]);

    const character = makeCharacter({
      order: ["c0"],
      byId: { c0: { classId: "s22_unfilled", level: 1 } },
    });

    const unfilled = getUnfilledChoices(character);

    expect(unfilled).toEqual([
      { poolId: POOL_ID, totalPicks: 1, currentPicks: 0 },
    ]);
  });
});
