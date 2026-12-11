import { RUNE_KNIGHT_MODIFIERS } from "@/core/data/rules/modifiers/by-class/fighter/rune-knight-modifiers";
import { buildExpertiseModifiers } from "@/core/data/rules/modifiers/expertise-modifiers";

describe("expertise modifier stacking", () => {
  it("shares the Fire Rune doubling effectId with tool expertise", () => {
    const expertise = buildExpertiseModifiers();
    const toolExpertise = expertise["expertise_tool.alchemistsSupplies"];
    const fireRune = RUNE_KNIGHT_MODIFIERS.fire_rune_tool_pb;

    expect(toolExpertise).toBeDefined();
    expect(toolExpertise.effectId).toBe("tool_pb_doubling");
    expect(fireRune.effectId).toBe(toolExpertise.effectId);
  });
});
