import { CombatState } from "@/core/entities/combat/combat-state";
import { OverrideTemplate } from "@/core/entities/rules/override/override-template";
import {
  applyStatus,
  cascadeStatusRemoval,
} from "@/core/rules/combat/runtime-effects-helper";

const combatState = (): CombatState => ({
  round: 1,
  currentTurnIndex: 0,
  initiativeOrder: 0,
  actionEconomy: {
    actions: { max: 1, current: 1 },
    bonusActions: { max: 1, current: 1 },
    reactions: { max: 1, current: 1 },
  },
  deathSaves: { successes: 0, failures: 0 },
  statuses: [],
  modifiers: {},
  runtimeModifiers: {},
  runtimeAdvantageInstances: {},
});

describe("resolved status templates", () => {
  it("uses a status override when applying a concentration limit", () => {
    const override = {
      id: "no_concentration_limit",
      kind: "status",
      target: { id: "concentrating" },
      patches: [{ op: "set", field: "limitStat", value: undefined }],
    } as unknown as OverrideTemplate;
    let cs = combatState();
    cs = applyStatus(
      cs,
      {
        id: "concentration:first",
        statusId: "concentrating",
        sourceId: "spell",
      },
      1,
      { active: [override] },
    );
    cs = applyStatus(
      cs,
      {
        id: "concentration:second",
        statusId: "concentrating",
        sourceId: "spell",
      },
      1,
      { active: [override] },
    );

    expect(
      cs.statuses.filter((s) => s.statusId === "concentrating"),
    ).toHaveLength(2);
  });

  it("uses a status override when deciding whether removal cascades", () => {
    const override = {
      id: "concentration_no_cascade",
      kind: "status",
      target: { id: "concentrating" },
      patches: [{ op: "set", field: "bindsSourceEffects", value: false }],
    } as unknown as OverrideTemplate;
    let cs = combatState();
    cs = {
      ...cs,
      runtimeModifiers: {
        source: {
          modifier: {
            id: "x",
            templateId: "x",
            sourceId: "spell",
            statModel: "raw",
            type: "flat",
            value: 1,
            priority: 0,
          },
          sourceId: "spell",
        },
      },
      statuses: [
        { id: "concentration", statusId: "concentrating", sourceId: "spell" },
      ],
    };

    cs = cascadeStatusRemoval(cs, cs.statuses[0], { active: [override] });

    expect(cs.runtimeModifiers.source).toBeDefined();
  });
});
