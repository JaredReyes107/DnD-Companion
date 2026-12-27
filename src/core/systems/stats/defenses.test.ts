import { Character } from "@/core/entities/character/Character";
import { registerHomebrewDefense } from "@/core/data/registries/defenses.registry";
import { registerHomebrewStatus } from "@/core/data/registries/status.registry";
import {
  combineDamageDefenses,
  resolveDefenses,
} from "@/core/systems/stats/defenses";

describe("status-bound defenses", () => {
  it("combines immunity, resistance, and vulnerability correctly", () => {
    expect(combineDamageDefenses(["Resistant", "Resistant"])).toBe("Resistant");
    expect(combineDamageDefenses(["Resistant", "Vulnerable"])).toBe("Neutral");
    expect(combineDamageDefenses(["Vulnerable", "Immune"])).toBe("Immune");
  });

  it("resolves feature and active-status defense grants", () => {
    registerHomebrewDefense({
      id: "test_slash_resistance",
      kind: "resistance",
      damageTypes: ["Slashing"],
    });
    registerHomebrewStatus({
      id: "test_defended",
      grants: [{ type: "defense", id: "test_slash_resistance" }],
    });

    const character = {
      combatState: {
        statuses: [{ id: "1", statusId: "test_defended", sourceId: "test" }],
      },
      acquisitions: {},
      classes: { order: [], byId: {} },
      featureChoices: {},
    } as unknown as Character;

    const result = resolveDefenses(character);
    expect(result.Slashing).toBe("Resistant");
  });
});
