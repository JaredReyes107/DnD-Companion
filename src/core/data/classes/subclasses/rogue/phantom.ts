import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const PHANTOM: SubclassTemplate = {
  id: "phantom",
  classId: "rogue",
  source: "Tasha's Cauldron of Everything",
  progression: {
    3: [
      "rogue.phantom.whispers_of_the_dead",
      "rogue.phantom.wails_from_the_grave",
    ],
    9: ["rogue.phantom.tokens_of_the_departed"],
    13: ["rogue.phantom.ghost_walk"],
    17: ["rogue.phantom.deaths_friend"],
  },

  featuresByLevel: {
    3: [
      {
        id: "rogue.phantom.whispers_of_the_dead",
        source: "subclass" as const,
        level: 3,
        //TODO: Add selection after short/long rest
        tags: ["proficiency", "utility"],
      },
      {
        id: "rogue.phantom.wails_from_the_grave",
        source: "subclass" as const,
        level: 3,
        grants: [
          { type: "action", id: "wails_from_the_grave" },
          { type: "resource", id: "wails_from_the_grave" },
        ],
        tags: ["combat", "damage"],
      },
    ],

    9: [
      {
        id: "rogue.phantom.tokens_of_the_departed",
        source: "subclass" as const,
        level: 9,
        grants: [
          { type: "resource", id: "soul_trinkets" },
          {
            type: "advantage",
            id: "tokens_of_the_departed_soul_trinkets",
          },
          { type: "action", id: "tokens_of_the_departed_capture" },
          { type: "action", id: "tokens_of_the_departed_retribution" },
          { type: "action", id: "tokens_of_the_departed_interrogate" },
        ],
        tags: ["combat", "utility", "reaction"],
      },
    ],

    13: [
      {
        id: "rogue.phantom.ghost_walk",
        source: "subclass" as const,
        level: 13,
        grants: [
          { type: "action", id: "ghost_walk" },
          { type: "resource", id: "ghost_walk" },
        ],
        tags: ["combat", "movement", "transformation"],
      },
    ],

    17: [
      {
        id: "rogue.phantom.deaths_friend",
        source: "subclass" as const,
        level: 17,
        //TODO: Override. Append to 'Wails from the Grave'. Recover 1 trinket on long rest if = 0
        tags: ["passive", "combat"],
      },
    ],
  },
};
