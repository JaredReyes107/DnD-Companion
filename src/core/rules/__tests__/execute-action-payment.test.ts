import { ActionInstance } from "@/core/entities/actions/action-instance";
import { Character } from "@/core/entities/character/Character";
import { E } from "@/core/entities/rules/expr/expr";
import { ModifierType } from "@/core/entities/modifiers/Modifier";
import {
  executeAction,
  isActionAvailable,
} from "@/core/systems/combat/action-execution/take-action";
import { makeChar } from "./fixtures";
import { normalizeAction } from "@/core/rules/costs/normalize-action";

const act = (over: Partial<ActionInstance>): ActionInstance =>
  normalizeAction({
    id: "t",
    sourceId: "t",
    boards: ["combat"],
    duration: { kind: "economy", slot: "action" },
    effects: [],
    ...over,
  });
const spend = {
  type: "modifyResource",
  resourceId: "second_wind",
  amount: -1,
} as const;
const run = (
  action: ActionInstance,
  character: Character,
  payment?: Parameters<typeof executeAction>[1]["payment"],
) => {
  const dispatch = jest.fn();
  const result = executeAction(action, { character, dispatch, payment });
  return { result, dispatch };
};

describe("legacy actions through the adapter", () => {
  it("pays, applies and charges the economy slot exactly once", () => {
    const { result, dispatch } = run(
      act({ effects: [spend] }),
      makeChar([["fighter", 5]], { second_wind: 0 }, true),
    );
    expect(result).toEqual({ ok: true });
    expect(dispatch).toHaveBeenCalledTimes(1);
    const out = dispatch.mock.calls[0][0] as Character;
    expect(out.resources.second_wind.spent).toBe(1);
    expect(out.combatState!.actionEconomy.actions.current).toBe(0);
  });

  it("a shortfall dispatches nothing", () => {
    const { result, dispatch } = run(
      act({ effects: [spend] }),
      makeChar([["fighter", 5]], { second_wind: 1 }, true),
    );
    expect(result).toEqual({
      ok: false,
      failure: { kind: "insufficient", resourceId: "second_wind" },
    });
    expect(dispatch).not.toHaveBeenCalled();
  });

  it("gains still clamp instead of blocking", () => {
    const gain = {
      type: "modifyResource",
      resourceId: "second_wind",
      amount: 1,
    } as const;
    const { result, dispatch } = run(
      act({ effects: [gain] }),
      makeChar([["fighter", 5]], { second_wind: 0 }, true),
    );
    expect(result).toEqual({ ok: true });
    expect(
      (dispatch.mock.calls[0][0] as Character).resources.second_wind.spent,
    ).toBe(0);
  });
});

describe("explicit cost options", () => {
  const opt = (id: string) => ({
    id,
    lines: [{ resource: { resourceId: "second_wind" }, delta: E.n(-1) }],
  });
  const two = act({ costOptions: [opt("a"), opt("b")] });
  const c = makeChar([["fighter", 5]], { second_wind: 0 }, true);

  it("needs a choice when there are several options", () => {
    expect(run(two, c).result).toEqual({
      ok: false,
      failure: { kind: "unknownOption" },
    });
    expect(run(two, c, { optionId: "zzz", params: {} }).result.ok).toBe(false);
    expect(run(two, c, { optionId: "b", params: {} }).result).toEqual({
      ok: true,
    });
  });
});

describe("healing and temporary HP action effects", () => {
  it("clamps healing to max HP", () => {
    const character = makeChar([["fighter", 5]]);
    character.hitPoints = {
      currentHP: 8,
      currentMaximumHP: 10,
      temporalHP: 0,
    };

    const { dispatch } = run(
      act({ effects: [{ type: "heal", amount: 5 }] }),
      character,
    );

    expect((dispatch.mock.calls[0][0] as Character).hitPoints.currentHP).toBe(
      10,
    );
  });

  it("resets death saves when healing applies at 0 HP", () => {
    const character = makeChar([["fighter", 5]], {}, true);
    character.hitPoints = {
      currentHP: 0,
      currentMaximumHP: 10,
      temporalHP: 0,
    };
    character.combatState!.deathSaves = { successes: 1, failures: 2 };

    const { dispatch } = run(
      act({ effects: [{ type: "heal", amount: 1 }] }),
      character,
    );
    const updated = dispatch.mock.calls[0][0] as Character;

    expect(updated.hitPoints.currentHP).toBe(1);
    expect(updated.combatState!.deathSaves).toEqual({
      successes: 0,
      failures: 0,
    });
  });

  it("keeps the larger temp HP value rather than stacking", () => {
    const character = makeChar([["fighter", 5]]);
    character.hitPoints.temporalHP = 8;

    const lowerGrant = run(
      act({ effects: [{ type: "gainTempHp", amount: 5 }] }),
      character,
    );
    const higherGrant = run(
      act({ effects: [{ type: "gainTempHp", amount: 12 }] }),
      character,
    );

    expect(
      (lowerGrant.dispatch.mock.calls[0][0] as Character).hitPoints.temporalHP,
    ).toBe(8);
    expect(
      (higherGrant.dispatch.mock.calls[0][0] as Character).hitPoints.temporalHP,
    ).toBe(12);
  });

  it("evaluates max HP effects from the resolved max HP stat", () => {
    const character = makeChar([["fighter", 5]]);
    character.statModifiers = {
      resolved_max_hp: {
        id: "resolved_max_hp",
        templateId: "unregistered_test_modifier",
        sourceId: "test",
        statModel: { type: "derived", key: "maxHp" },
        type: ModifierType.ADDITIVE,
        value: 5,
        priority: 300,
      },
    };

    const { dispatch } = run(
      act({ effects: [{ type: "gainTempHp", amount: E.hp("max") }] }),
      character,
    );

    expect((dispatch.mock.calls[0][0] as Character).hitPoints.temporalHP).toBe(
      15,
    );
  });
});

describe("availability", () => {
  it("false outside combat, false when unaffordable, true otherwise", () => {
    const a = act({ effects: [spend] });
    expect(
      isActionAvailable(makeChar([["fighter", 5]], { second_wind: 0 }), a),
    ).toBe(false);
    expect(
      isActionAvailable(
        makeChar([["fighter", 5]], { second_wind: 1 }, true),
        a,
      ),
    ).toBe(false);
    expect(
      isActionAvailable(
        makeChar([["fighter", 5]], { second_wind: 0 }, true),
        a,
      ),
    ).toBe(true);
  });
  it("a missing resource is unavailable, not an exception", () => {
    expect(
      isActionAvailable(
        makeChar([["fighter", 5]], {}, true),
        act({ effects: [spend] }),
      ),
    ).toBe(false);
  });
});
