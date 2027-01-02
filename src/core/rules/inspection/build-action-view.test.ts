import { getActionById } from "@/core/data/registries/actions.registry";
import { makeChar } from "../__tests__/fixtures";
import { buildActionView } from "./build-action-view";

jest.mock("../overrides/resolve-template", () => {
  const actual = jest.requireActual("../overrides/resolve-template");
  return {
    ...actual,
    resolveTemplateWith: jest.fn(actual.resolveTemplateWith),
  };
});

import { resolveTemplateWith } from "../overrides/resolve-template";

describe("buildActionView", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("builds Lay on Hands range and cleanse costs", () => {
    const character = makeChar([["paladin", 5]], { lay_on_hands: 5 });
    const view = buildActionView(character, "lay_on_hands");

    expect(view.duration).toEqual({ kind: "economy", slot: "action" });
    expect(view.boards).toEqual(["combat", "roleplay", "exploration"]);
    expect(view.sources).not.toHaveLength(0);
    expect(view.costOptions).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "lay_on_hands_heal",
          affordable: true,
          lines: [
            {
              resource: {
                kind: "resource",
                resourceId: "lay_on_hands",
              },
              direction: "spend",
              amount: { min: 1, max: 20 },
            },
          ],
        }),
        expect.objectContaining({
          id: "lay_on_hands_cleanse",
          affordable: true,
          lines: [
            {
              resource: {
                kind: "resource",
                resourceId: "lay_on_hands",
              },
              direction: "spend",
              amount: 5,
            },
          ],
        }),
      ]),
    );
  });

  it("builds Font of Magic standard-slot choices", () => {
    const character = makeChar([["sorcerer", 3]], {
      sorcery_points: 3,
      spell_slot_1: 0,
      spell_slot_2: 0,
    });
    const view = buildActionView(character, "font_of_magic_to_spellslots");

    expect(view.costOptions.length).toBeGreaterThan(0);
    expect(view.costOptions[0]).toEqual(
      expect.objectContaining({
        id: "font_of_magic_to_slot",
        lines: expect.arrayContaining([
          expect.objectContaining({
            resource: {
              kind: "resource",
              resourceId: "sorcery_points",
            },
            direction: "spend",
            amount: { dependsOn: "slot" },
          }),
        ]),
      }),
    );
  });

  it("keeps a non-empty override trail", () => {
    const template = getActionById("lay_on_hands");
    jest.mocked(resolveTemplateWith).mockReturnValueOnce({
      kind: "action",
      id: "lay_on_hands",
      template,
      trail: [
        {
          overrideId: "test_action_override",
          sourceId: "test_feature",
          op: "set",
          field: "duration",
          before: template.duration,
          after: { kind: "economy", slot: "bonusAction" },
        },
      ],
    });

    const character = makeChar([["paladin", 5]]);
    const view = buildActionView(character, "lay_on_hands");

    expect(view.overrideTrail).toEqual([
      expect.objectContaining({
        overrideId: "test_action_override",
        field: "duration",
      }),
    ]);
  });
});
