import { hydrateCharacter } from "./character-migration";

describe("hydrateCharacter acquisitions migration", () => {
  it("migrates legacy character features into acquisitions", () => {
    const character = hydrateCharacter({
      id: "legacy",
      features: {
        innate_feature: { featureId: "test.innate_feature" },
        homebrew_feature: {
          featureId: "test.homebrew_feature",
          sourceId: "Campaign House Rule",
        },
      },
    });

    expect(
      (character as unknown as { features?: unknown }).features,
    ).toBeUndefined();
    expect(character.acquisitions).toEqual({
      innate_feature: {
        id: "innate_feature",
        grantor: { kind: "feature", id: "test.innate_feature" },
        reason: { kind: "innate" },
      },
      homebrew_feature: {
        id: "homebrew_feature",
        grantor: { kind: "feature", id: "test.homebrew_feature" },
        reason: {
          kind: "homebrew",
          label: "Campaign House Rule",
        },
      },
    });
  });

  it("preserves current acquisitions instead of remigrating legacy features", () => {
    const character = hydrateCharacter({
      acquisitions: {
        current: {
          id: "current",
          grantor: { kind: "feature", id: "test.current_feature" },
          reason: { kind: "innate" },
        },
      },
      features: {
        legacy: { featureId: "test.legacy_feature" },
      },
    });

    expect(character.acquisitions).toEqual({
      current: {
        id: "current",
        grantor: { kind: "feature", id: "test.current_feature" },
        reason: { kind: "innate" },
      },
    });
  });
});
