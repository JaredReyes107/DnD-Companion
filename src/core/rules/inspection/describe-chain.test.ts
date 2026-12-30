import { Character } from "@/core/entities/character/Character";
import { CharacterClasses } from "@/core/entities/character/character-classes";
import { GrantorRef } from "@/core/entities/rules/grantor";
import { registerHomebrewClass } from "@/core/data/registries/classes.registry";
import { registerHomebrewFeature } from "@/core/data/registries/features.registry";
import { registerHomebrewOption } from "@/core/data/registries/options.registry";
import { resolveGrants } from "../character/resolve-grants";
import { describeChain } from "./describe-chain";

function makeCharacter(
  classes: CharacterClasses,
  featureChoices: Character["featureChoices"] = {},
): Character {
  return { classes, featureChoices } as Character;
}

describe("describeChain", () => {
  it("maps each GrantorRef kind to the matching SourceSegment", () => {
    const chain: GrantorRef[] = [
      { kind: "class-slot", instanceId: "c0", classId: "rogue", level: 7 },
      { kind: "subclass", subclassId: "thief", level: 7 },
      { kind: "feature", id: "evasion" },
      { kind: "option", id: "opt_1", poolId: "pool_1" },
      { kind: "acquisition", id: "acq_1" },
    ];

    expect(describeChain(chain)).toEqual([
      { kind: "class", classId: "rogue", level: 7 },
      { kind: "subclass", subclassId: "thief", level: 7 },
      { kind: "feature", id: "evasion" },
      { kind: "option", id: "opt_1", poolId: "pool_1" },
      { kind: "acquisition", id: "acq_1" },
    ]);
  });

  it("returns an empty array for an empty chain", () => {
    expect(describeChain([])).toEqual([]);
  });

  it("Evasion from Rogue 7 and Monk 7 yields two chains", () => {
    const character = makeCharacter({
      order: ["rogue", "monk"],
      byId: {
        rogue: { classId: "rogue", level: 7 },
        monk: { classId: "monk", level: 7 },
      },
    });

    const evasionGrants = resolveGrants(character).filter(
      (grant) => grant.grant.type === "feature" && grant.grant.id === "evasion",
    );

    expect(evasionGrants).toHaveLength(2);

    const chains = evasionGrants.map((grant) => describeChain(grant.chain));
    expect(chains).toHaveLength(2);
    expect(chains.map((chain) => chain[0])).toEqual([
      { kind: "class", classId: "rogue", level: 7 },
      { kind: "class", classId: "monk", level: 7 },
    ]);
  });

  it("option-granted feature chain includes the option hop", () => {
    const poolId = "test.describe_option_pool";
    const optionId = "test.describe_option";
    const optionFeatureId = "test.describe_option_granted_feature";

    registerHomebrewOption({
      id: optionId,
      poolIds: [poolId],
      grants: [{ type: "feature", id: optionFeatureId }],
    });
    registerHomebrewFeature({
      id: optionFeatureId,
      source: "other",
      grants: [],
    });

    const rootFeatureId = "test.describe_option_root";
    registerHomebrewFeature({
      id: rootFeatureId,
      source: "other",
      grants: [{ type: "choice", id: poolId }],
    });

    const classId = `describe_option_test_class`;

    registerHomebrewClass({
      id: classId,
      hitDie: 10,
      primaryAbilities: ["STR"],
      savingThrows: ["STR", "CON"],
      progression: { 1: [rootFeatureId] },
    });

    const character = makeCharacter(
      {
        order: ["c0"],
        byId: { c0: { classId, level: 1 } },
      },
      {
        [poolId]: { poolId, selectedOptionIds: [optionId] },
      },
    );

    const grants = resolveGrants(character);
    const optionGrant = grants.find(
      (grant) =>
        grant.grant.type === "feature" && grant.grant.id === optionFeatureId,
    );

    expect(optionGrant).toBeDefined();
    expect(describeChain(optionGrant?.chain ?? [])).toEqual(
      expect.arrayContaining([{ kind: "option", id: optionId, poolId }]),
    );
  });

  it("acquisition chain starts with the acquisition segment", () => {
    const acquiredFeatureId = "test.describe_acquired_feature";
    const childResourceId = "test.describe_acquired_resource";
    registerHomebrewFeature({
      id: acquiredFeatureId,
      source: "other",
      grants: [{ type: "resource", id: childResourceId }],
    });

    const character = makeCharacter({ order: [], byId: {} });
    character.acquisitions = {
      acq_1: {
        id: "acq_1",
        grantor: { kind: "feature", id: acquiredFeatureId },
        reason: { kind: "innate" },
      },
    };

    const grants = resolveGrants(character);
    const acquiredGrant = grants.find(
      (grant) =>
        grant.grant.type === "feature" && grant.grant.id === acquiredFeatureId,
    );
    expect(acquiredGrant).toBeDefined();
    // The feature grant itself is rooted at the acquisition.
    expect(describeChain(acquiredGrant?.chain ?? [])).toEqual([
      { kind: "acquisition", id: "acq_1" },
    ]);

    // A grant OF the acquired feature extends the chain with the feature segment.
    const childGrant = grants.find(
      (grant) =>
        grant.grant.type === "resource" && grant.grant.id === childResourceId,
    );
    expect(childGrant).toBeDefined();
    expect(describeChain(childGrant?.chain ?? [])).toEqual([
      { kind: "acquisition", id: "acq_1" },
      { kind: "feature", id: acquiredFeatureId },
    ]);
  });
});
