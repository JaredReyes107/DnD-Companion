import { Character } from "@/core/entities/character/Character";
import { registerHomebrewDefense } from "@/core/data/registries/defenses.registry";
import { registerHomebrewStatus } from "@/core/data/registries/status.registry";
import {
  combineDamageDefenses,
  resolveDefenses,
} from "@/core/systems/stats/defenses";
import { getDefenseTemplateById } from "@/core/data/registries/defenses.registry";
import { getStatusTemplateById } from "@/core/data/registries/status.registry";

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

  it("migrates Rage resistance to the raging status", () => {
    const raging = getStatusTemplateById("raging");
    expect(raging.grants).toContainEqual({
      type: "defense",
      id: "rage_resistance",
    });

    const resistance = getDefenseTemplateById("rage_resistance");
    expect(resistance).toEqual({
      id: "rage_resistance",
      kind: "resistance",
      damageTypes: ["Bludgeoning", "Piercing", "Slashing"],
    });

    const character = {
      combatState: {
        statuses: [{ id: "1", statusId: "raging", sourceId: "barbarian" }],
      },
      acquisitions: {},
      classes: { order: [], byId: {} },
      featureChoices: {},
    } as unknown as Character;

    const result = resolveDefenses(character);
    expect(result.Bludgeoning).toBe("Resistant");
    expect(result.Piercing).toBe("Resistant");
    expect(result.Slashing).toBe("Resistant");
  });
});
