/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ActionInstance } from "@/core/entities/actions/action-instance";
import { Character } from "@/core/entities/character/Character";
import { E } from "@/core/entities/rules/expr/expr";
import { registerHomebrewResource } from "@/core/data/registries/resources.registry";
import { takeShortRest } from "@/core/rules/character/resting";
import { executeAction } from "@/core/systems/combat/action-execution/take-action";
import { makeChar } from "./fixtures";
import { CostOption } from "@/core/entities/actions/cost-option";

const homebrew = (id: string, recharge: object[]) =>
  registerHomebrewResource({
    id,
    category: "feats",
    max: E.n(3),
    origin: { book: "homebrew", setId: "t14" },
    recharge: recharge as never,
  });

beforeAll(() => {
  homebrew("t14_threshold", [
    // refills only while current <= WIS modifier (0 with the fixture's scores)
    {
      trigger: { type: "shortRest" },
      when: { operator: "<=", value: E.mod("WIS") },
      amount: "full",
    },
  ]);
  homebrew("t14_reset", [
    { trigger: { type: "shortRest" }, amount: { kind: "reset", value: 1 } },
  ]);
});

describe("recharge thresholds and amounts accept formulas or literals", () => {
  it("a formula threshold gates the rule", () => {
    const empty = takeShortRest(
      makeChar([["fighter", 5]], { t14_threshold: 3 }),
    ); // current 0
    expect(empty.resources.t14_threshold.spent).toBe(0);
    const partial = takeShortRest(
      makeChar([["fighter", 5]], { t14_threshold: 1 }),
    ); // current 2
    expect(partial.resources.t14_threshold.spent).toBe(1);
  });

  it("a literal reset amount works", () => {
    expect(
      takeShortRest(makeChar([["fighter", 5]], { t14_reset: 0 })).resources
        .t14_reset.spent,
    ).toBe(2);
  });
});

describe("durationRounds as a formula", () => {
  const act = (
    durationRounds: ActionInstance["effects"][number] extends infer E
      ? never
      : never | any,
  ) =>
    ({
      id: "t14",
      sourceId: "t",
      boards: [],
      duration: { kind: "instantaneous" },
      effects: [{ type: "applyStatus", statusId: "prone", durationRounds }],
    }) as ActionInstance;
  const run = (action: ActionInstance) => {
    const dispatch = jest.fn();
    executeAction(action, {
      character: makeChar([["fighter", 5]], {}, true),
      dispatch,
    });
    return dispatch.mock.calls[0]?.[0] as Character | undefined;
  };

  it("evaluates the formula against the character (PB 3 at level 5)", () => {
    const out = run(act(E.pb()));
    expect(out!.combatState!.statuses[0].expiryConditions).toEqual([
      { type: "startOfTurn", round: 4 },
    ]);
  });

  it("an unresolvable duration skips the effect instead of making it permanent", () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    const out = run(act(E.param("p")));
    expect(out!.combatState!.statuses).toEqual([]);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});

describe("paid parameters in action effects", () => {
  const quantityOption: CostOption = {
    id: "quantity",
    params: [
      {
        id: "amount",
        kind: "range",
        min: E.n(1),
        max: E.resource("lay_on_hands"),
      },
    ],
    lines: [
      {
        resource: { resourceId: "lay_on_hands" },
        delta: E.sub(E.n(0), E.param("amount")),
      },
    ],
  };

  it("feeds the selected range value into heal and temp HP amounts", () => {
    const healAction = {
      id: "param_heal",
      sourceId: "test",
      boards: [],
      duration: { kind: "instantaneous" },
      costOptions: [quantityOption],
      effects: [{ type: "heal", amount: E.param("amount") }],
    } as ActionInstance;
    const tempHpAction = {
      ...healAction,
      id: "param_temp_hp",
      effects: [{ type: "gainTempHp", amount: E.param("amount") }],
    } as ActionInstance;
    const character = makeChar([["paladin", 5]], { lay_on_hands: 5 }, true);
    character.hitPoints = { ...character.hitPoints, currentHP: 5 };

    const healDispatch = jest.fn();
    executeAction(healAction, {
      character,
      dispatch: healDispatch,
      payment: {
        optionId: "quantity",
        params: { amount: { kind: "range", value: 3 } },
      },
    });
    expect(healDispatch.mock.calls[0]?.[0].hitPoints.currentHP).toBe(8);

    const tempDispatch = jest.fn();
    executeAction(tempHpAction, {
      character,
      dispatch: tempDispatch,
      payment: {
        optionId: "quantity",
        params: { amount: { kind: "range", value: 3 } },
      },
    });
    expect(tempDispatch.mock.calls[0]?.[0].hitPoints.temporalHP).toBe(3);
  });

  it("feeds the selected range value into gains and status durations", () => {
    const gainAction = {
      id: "param_gain",
      sourceId: "test",
      boards: [],
      duration: { kind: "instantaneous" },
      costOptions: [quantityOption],
      effects: [
        {
          type: "modifyResource",
          resourceId: "sorcery_points",
          amount: E.param("amount"),
        },
      ],
    } as ActionInstance;
    const statusAction = {
      id: "param_status",
      sourceId: "test",
      boards: [],
      duration: { kind: "instantaneous" },
      costOptions: [quantityOption],
      effects: [
        {
          type: "applyStatus",
          statusId: "prone",
          durationRounds: E.param("amount"),
        },
      ],
    } as ActionInstance;
    const character = makeChar(
      [["paladin", 5]],
      { lay_on_hands: 5, sorcery_points: 3 },
      true,
    );

    const gainDispatch = jest.fn();
    executeAction(gainAction, {
      character,
      dispatch: gainDispatch,
      payment: {
        optionId: "quantity",
        params: { amount: { kind: "range", value: 3 } },
      },
    });
    expect(gainDispatch.mock.calls[0]?.[0].resources.sorcery_points.spent).toBe(
      0,
    );

    const statusDispatch = jest.fn();
    executeAction(statusAction, {
      character,
      dispatch: statusDispatch,
      payment: {
        optionId: "quantity",
        params: { amount: { kind: "range", value: 3 } },
      },
    });
    expect(
      statusDispatch.mock.calls[0]?.[0].combatState.statuses[0],
    ).toMatchObject({
      statusId: "prone",
    });
  });
});
