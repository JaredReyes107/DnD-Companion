import path from "node:path";
import { getOwnerPlan } from "./codemod-features";

describe("feature migration codemod", () => {
  it("reports helper-produced Barbarian ASI definitions instead of silently skipping them", () => {
    const barbarianPath = path.resolve(
      __dirname,
      "../src/core/data/classes/Barbarian.ts",
    );
    const plan = getOwnerPlan(barbarianPath);

    expect(plan).toBeDefined();
    expect(
      plan?.unsupported.some((note) => note.includes("helper-produced")),
    ).toBe(true);
  });

  it("extracts ordinary inline FeatureTemplate objects for registry review", () => {
    const roguePath = path.resolve(
      __dirname,
      "../src/core/data/classes/Rogue.ts",
    );
    const plan = getOwnerPlan(roguePath);

    expect(plan).toBeDefined();
    expect(
      Object.values(plan?.levels ?? {}).some((features) =>
        features.some((feature) => feature.definitionText),
      ),
    ).toBe(true);
  });
});
