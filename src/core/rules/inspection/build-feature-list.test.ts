import { makeChar } from "../__tests__/fixtures";
import { buildFeatureList } from "./build-feature-list";

describe("buildFeatureList", () => {
  it("lists and sorts Fighter 5 class features", () => {
    const features = buildFeatureList(makeChar([["fighter", 5]]));

    expect(features.map((feature) => feature.featureId)).toContain(
      "fighter.extra_attack_fighter",
    );
    expect(features.map((feature) => feature.featureId)).toContain(
      "fighter.second_wind",
    );

    const extraAttack = features.find(
      (feature) => feature.featureId === "fighter.extra_attack_fighter",
    );
    expect(extraAttack?.sources).not.toHaveLength(0);
  });

  it("lists Cleric/Life 3 subclass features", () => {
    const features = buildFeatureList(makeChar([["cleric", 3, "life"]]));

    expect(features.map((feature) => feature.featureId)).toContain(
      "cleric.life.bonus_proficiencies_life",
    );
    expect(features.map((feature) => feature.featureId)).toContain(
      "cleric.life.life_domain_spells",
    );

    const lifeFeature = features.find(
      (feature) => feature.featureId === "cleric.life.disciple_of_life",
    );
    expect(lifeFeature?.sources[0]).toContainEqual({
      kind: "subclass",
      subclassId: "life",
      level: 1,
    });
  });

  it("deduplicates Evasion and keeps Rogue 7 and Monk 7 chains", () => {
    const features = buildFeatureList(
      makeChar([
        ["rogue", 7],
        ["monk", 7],
      ]),
    );
    const evasion = features.find((feature) => feature.featureId === "evasion");

    expect(evasion).toBeDefined();
    expect(evasion?.sources).toHaveLength(2);
    expect(evasion?.sources.map((chain) => chain[0])).toEqual(
      expect.arrayContaining([
        { kind: "class", classId: "rogue", level: 7 },
        { kind: "class", classId: "monk", level: 7 },
      ]),
    );
  });
});
