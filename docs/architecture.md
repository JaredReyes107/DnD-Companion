# System Architecture

The D&D Companion utilizes a modular, layered clean architecture design. This separates the presentation layer (UI) from the infrastructure and isolates the core D&D game logic into an independent engine.

## High-Level Dependency Graph

```mermaid
graph TD
    %% Define Layers
    App[App / Navigation Layer]:::uiLayer
    Components[Components / UI]:::uiLayer
    Provider[CharacterProvider]:::providerLayer

    subgraph Repositories [Repository Layer]
        CRepo[CharacterRepository]:::repoLayer
        ERepo[EncounterRepository]:::repoLayer
    end

    subgraph Store [Global UI State]
        CharStore[characterStore]:::storeLayer
        LocStore[localizationStore]:::storeLayer
    end

    subgraph Core [Core Engine]
        Data[Data / Static Definitions]:::coreLayer
        Entities[Entities / Domain Models]:::coreLayer
        Rules[Rules / Pure Functions]:::coreLayer
        Systems[Systems / Game Engines]:::coreLayer
        Combat[Combat / Intent System]:::coreLayer

        Rules --> Entities
        Rules --> Data
        Systems --> Rules
        Systems --> Entities
        Combat --> Rules
        Combat --> Systems
    end

    %% Dependencies
    App --> Provider
    App --> Store
    App --> Repositories

    Provider --> Repositories
    Provider --> Core

    App --> Components
    Components --> Core

    %% Styling
    classDef uiLayer fill:#f9f9f9,stroke:#333,stroke-width:2px;
    classDef providerLayer fill:#fce4ec,stroke:#c62828,stroke-width:2px;
    classDef repoLayer fill:#e8eaf6,stroke:#3949ab,stroke-width:2px;
    classDef storeLayer fill:#fff8e1,stroke:#f9a825,stroke-width:2px;
    classDef infraLayer fill:#fff3e0,stroke:#f57c00,stroke-width:2px;
    classDef coreLayer fill:#e8f5e9,stroke:#388e3c,stroke-width:2px;
```

## Layer Definitions

### 1. App (`src/app`)

Handles application routing, navigation stacks (using Expo Router), and global providers. It dictates _where_ a user goes. Screens receive their data from the `CharacterProvider` context rather than reading from repositories directly.

### 2. CharacterProvider (`src/utils/character-provider.tsx`)

The runtime join layer between the `Character` record and the `EncounterState`. Responsible for:

- Loading the character from `CharacterRepository` on mount.
- Loading or bootstrapping the character's encounter from `EncounterRepository`.
- Hydrating `character.combatState` from `encounter.participants[characterId]` before passing data to screens.
- Exposing `saveCharacter` and `saveEncounter` so screens can persist mutations through the correct repository without direct storage access.

All combat screens consume data exclusively through `useCharacter()`, which returns `{ character, encounter, saveCharacter, saveEncounter, loading }`.

### 3. Repository Layer (`src/repositories`)

Abstractions over AsyncStorage, one per domain entity. They are the only layer permitted to read from or write to persistent storage directly.

| Repository | Responsibility |
|---|---|
| `CharacterRepository` | CRUD for the `Character[]` list; calls `hydrateCharacter()` on every read |
| `EncounterRepository` | CRUD for `EncounterState` records, keyed by encounter ID; lookup by participant character ID |

Repositories are plain objects with async methods. They contain no business logic and no React dependencies.

**Character hydration**: `hydrateCharacter()` in `src/repositories/character-migration.ts` must be called on every raw AsyncStorage read. `CharacterRepository` does this automatically. Dynamic maps (`acquisitions`, `resources`, `actions`, `statModifiers`, `featureChoices`) default to `{}` wholesale on migration — never deep-merged.

### 4. Store (`src/store`)

Zustand stores for UI-level state only.

| Store | Responsibility |
|---|---|
| `characterStore` | Persists `selectedCharacterId`; full character data lives in repositories |
| `localizationStore` | Active locale and i18n string map |

Encounter state and combat state are **never** held in Zustand stores.

### 5. Components (`src/components`)

Reusable, stateless UI atoms and molecules (Buttons, Text, Cards). They receive data and callbacks as props and contain no storage or navigation logic.

### 6. Core Engine (`src/core`)

The isolated D&D Engine. Its architecture guarantees that the game mechanics can be tested, simulated, or exported to a backend server without any React dependencies.

- **Entities** (`src/core/entities/`): Pure TypeScript types only. Zero logic, zero functions. Defines the shapes that data conforms to and that the engine operates on.
- **Data** (`src/core/data/`): Concrete instances of entity types — the registered templates, static game content, registries, and scaling tables. Still no logic, but contains the specific D&D content.
- **Rules** (`src/core/rules/`): Pure functions that compute things. Takes state/templates as input, returns derived values or new state. No side effects, no React, no storage.
- **Systems** (`src/core/systems/`): Orchestrators that apply state transformations over time, spanning multiple rules calls (`StatResolver`, `CombatEngine`, `ModifierEngine`, `SnapshotManager`).
- **Combat** (`src/core/combat/`): The intent-based action resolution pipeline (`IntentQueue`, `IntentResolver`, `ReactionSystem`). Sits above Systems — it uses the rule execution graph but is not part of the Systems orchestration layer.

### Layer boundary rules

| What it is | Layer | Path pattern |
|---|---|---|
| Type or interface defining a shape | `entities/` | `entities/rules/thing-template.ts` or `entities/character/thing-instance.ts` |
| Static D&D content (a specific feature, option, pool) | `data/` | `data/rules/options/{class}/thing.ts` |
| Registry (lookup by id, homebrew extension point) | `data/registries/` | `data/registries/things.registry.ts` |
| Pure function (calculate, build, resolve) | `rules/` | `rules/character/things-helper.ts` |
| Multi-step orchestration, stateful operations | `systems/` | `systems/combat/thing-system.ts` |
| Intent routing, reaction windows | `combat/intents/` | `combat/intents/intent-resolver.ts` |

---

## Key Architectural Rule: State Ownership

`CombatState` is owned by `EncounterState`, not by `Character`. The `Character` record stored in AsyncStorage does not contain `combatState`. It is injected at runtime by the `CharacterProvider` after loading the encounter. This means:

- Screens read `character.combatState` freely — the provider guarantees it is populated by the time any combat screen renders.
- Screens must **not** call `saveCharacter` to persist combat state changes (action economy, round tracking, runtime modifiers). Those go through `saveEncounter`.
- Screens must **not** construct `EncounterState` inline. The provider owns encounter construction and lifecycle.

---

## Key Architectural Rule: Resolve All Grants Through One Graph

`resolveGrants(character)` is the only traversal for class/subclass schedules, features, choices, selected options, and acquisitions. It returns `ResolvedGrant[]`, with both the grant and its root-to-immediate-grantor `chain`.

Root sources are:

1. **Class/subclass schedules** — class and subclass `progression` entries up to the character's current level.
2. **Acquisitions** — persisted `character.acquisitions` entries describe an acquired feature and whether its reason is innate or homebrew.

The resolver recurses through feature grants and selected choice options. It guards cycles and limits expansion depth. It is memoized for class identity, feature choices, and acquisitions, and is independent of React, storage, and the predicate evaluator.

The result is derived only; resolved grants and chains are never persisted on `Character`.

---

## Key Architectural Rule: Feature Grants

`FeatureTemplate` expresses what a feature provides through a single `grants?: FeatureGrant[]` array. The `FeatureGrant` discriminated union currently supports:

```ts
type FeatureGrant =
  | { type: "resource"; id: string }
  | { type: "action"; id: string }
  | { type: "modifier"; id: string }
  | { type: "feature"; id: string }
  | { type: "choice"; id: string; picks?: Num } // references a ChoicePoolTemplate id
  | { type: "proficiency"; nodeId: string }  // grants proficiency at a CheckNode
  | { type: "language"; nodeId: string; modes: LanguageMode[] }
  | { type: "advantage"; id: string }
  | { type: "defense"; id: string }
  | { type: "override"; id: string };
```

Adding a new grant kind requires a one-line addition to the union and a new filter in the relevant helper — no structural changes to `FeatureTemplate` itself. Use the `grantsOfType(feature.grants, "x")` helper from `src/core/rules/shared/grant-filters.ts` rather than inline filtering — it provides proper TypeScript narrowing.

Features may declare `modeling?: "full" | "partial" | "descriptive"`. This is authoring metadata, not a runtime behavior switch:

- `full`: the engine models the mechanics directly.
- `partial`: some mechanics are modeled; the remaining behavior is manual or descriptive.
- `descriptive`: the engine does not model the feature's mechanics.

---

## Key Architectural Rule: Phase 1 Primitive Vocabulary

The Phase 1 manual decisions define the primitive vocabulary used by data authoring and integrity tests:

- **Resource-gated passives** use `ModifierTemplate.condition` or `AdvantageTemplate.condition` predicates over `E.resource(...)` or `P.resourceAtLeast(...)`. They do not use feature-id checks or stored toggles.
- **Accumulating resources** set `ResourceTemplate.mode: "accumulating"` and use `ResourceInstance.held`. `spent` is reserved for depleting resources. The current value is clamped to `0..max`.
- **Unlimited uses** use JSON-safe `E.unbounded()` expressions; runtime evaluation is `Infinity`. Templates must not contain raw non-finite numeric literals.
- **Variable costs** use `CostOption.params` plus `E.param(...)` in cost lines and effect expressions. Param scope is the selected cost option, and every effect reference must have a declared param on every reachable option.
- **Defenses** use `{ type: "defense"; id }` grants and `DefenseTemplate` records. Defense resolution is informational; it reports resistance, vulnerability, immunity, or condition immunity and never replaces DM damage adjudication.
- **Status timing** uses `statusStart` and `statusEnd` timing triggers. Existing status, duration, and `endEffects` mechanisms remain authoritative for all cases they already express.
- **HP effects** use owner-only deterministic `heal` and `gainTempHp` action effects. Rolled healing remains manual. Healing clamps and temporary HP uses the maximum current/new value.
- **Movement and senses** use `{ type: "movement"; mode }` and `{ type: "sense"; sense }` stat models. Walking remains the derived `speed` stat; open IDs are localized and exact-match targeted.

The complete Phase 1 inventory and its disposition of the gap scan are in [phase1-progress.md](proposals/phase1-progress.md). Implementation decisions take precedence over the proposal text when code and documentation differ.

---

## Key Architectural Rule: Derived Over Stored

State is stored only when it cannot be recomputed. Everything else is derived at read time.

| Stored | Derived |
|---|---|
| `ResourceInstance.spent` | resource max and current |
| `featureChoices`, `acquisitions`, classes | active actions, resources, modifiers, overrides |
| `combatState` (owned by the encounter) | resolved stats |

If a value can go stale when a level, feature or override changes, it must not be stored.

## Key Architectural Rule: Behaviour Changes Are Overrides

A feature that changes another feature's non-numeric behaviour grants an `OverrideTemplate`
(`{ type: "override" }` grant) instead of containing conditional logic. Numeric changes remain
modifiers. See `overrides.md`.

`FeatureGrant` now also includes `{ type: "override"; id: string }`. Options inherit it.

---

## Key Architectural Rule: Optional/Selectable Features

Features that offer a pool of options the character picks from (Fighter Maneuvers/Runes, Eldritch Invocations, Metamagic, Fighting Styles) are modeled through three cooperating types:

- **`ChoicePoolTemplate`** — defines the pool id, options, selection trigger, and duplicate-selection policy.
- **`OptionTemplate`** — defines a single selectable option. Its `grants` field is `OptionGrant[]`, which is `Exclude<FeatureGrant, { type: "choice" }>` — all grant variants except `choice`, preventing circular resolution.
- **`ChoiceInstance`** — runtime character state recording which options have been selected, stored on `character.featureChoices` using `${scopeKey}/${poolId}` keys.

`bootstrapFeatureChoices(character)` seeds `featureChoices` for all unlocked pools without overwriting existing selections. Call it on every save. Options that are no longer granted by any active feature are pruned automatically.

The `selectionTrigger` on a pool is a UI default, not an engine constraint. `resetChoicesForTrigger(character, "onLongRest")` and `"onShortRest"` clear the appropriate pools during rest flows.

---

## Key Architectural Rule: Check Node Tree

Proficiencies, skills, saving throws, and tool checks are all modeled as a **directed acyclic graph (DAG)** of `CheckNode`s in `src/core/data/rules/checks/`. Each node has a `category` (`skillCheck`, `savingThrow`, `toolCheck`), `parentIds`, and an optional default `ability`. Abstract nodes (e.g. `skillCheck`, `tool.root`, `skillCheck.STR`) exist purely as parents — they cannot be rolled directly.

This design enables:
- A proficiency recorded at `weapon.martial` covers every martial weapon leaf without rebuilding.
- A modifier targeting `skillCheck.STR` applies to all STR-based skills, plus any skill whose `abilityOverride` points to STR.
- `getCheckNodeAncestryChain(nodeId)` and `resolveCheckNodeAncestryChain(nodeId, resolvedAbility)` are the canonical ways to walk the tree.

---

## Key Architectural Rule: Two-Phase Stat Resolution

Stats are resolved in two phases to handle circular dependency between ability scores and derived values:

1. **`resolveBase(character, runtime)`** — resolves the six ability scores and proficiency bonus only. All modifiers in the pool see the *raw* (pre-modifier) ability scores during their value formula evaluation in this stage.
2. **`resolveAllStats(character, runtime)`** (via `resolveOutOfCombat` / `resolveInCombat`) — resolves every `StatModel` (checks, derived stats, spellcasting) using the `ResolvedBase` from phase 1. Formula modifiers see the final ability scores from phase 1 at this stage.

---

## Key Architectural Rule: Initialization

`initializeCoreSystems()` in `src/core/init.ts` must be called exactly once at app startup before any registry lookup or rule resolution. It:
1. Loads all `RuleDefinition`s from `src/rules/rules.generated.ts` into the `ruleRegistry`.

It is guarded by an `initialized` flag so calling it twice is safe, but the first call **must** happen before any game logic runs.

---

## Key Architectural Rule: Costs Are Normalized at the Registry

Actions are authored with `costOptions` (or legacy negative spends). `getActionRegistry()`
normalizes everything to `costOptions`, so consumers never see legacy spends. Payment is a pure
validate-then-apply pipeline (`costs.md`).

---

## Known Structural Issues (Migration Targets)

The following confirmed misplacements predate the current architecture and are tracked for a future cleanup pass:

- `src/core/entities/combat/encounter-helper.ts` — contains functions (`buildEncounterState`, `startEncounter`). Pure construction belongs in `rules/`, repository calls in `systems/`.
- `src/core/systems/combat/combatEngine.ts` uses an `EncounterState` from `entities/combat/EncounterState` (with `round`/`activeTurn`/`initiative`/`activeEffects`) that is structurally different from the persistence `EncounterState` in `entities/combat/encounter-state.ts` (with `currentRound`/`currentTurnIndex`/`participants`). These two types need unification.
- `src/core/rules/combat/combat-helper.ts` and `src/core/entities/combat/combat-helper.ts` — duplicate files, same content in two locations.
- `src/core/rules/character/leveling.ts` and `src/core/entities/progression/leveling.ts` — duplicate files.
- `src/core/data/rules/XP_Table.ts` and `src/core/entities/progression/XP_Table.ts` — duplicate data.

- `E` and `P` (builder functions) live in `entities/rules/expr` and `entities/rules/predicate`, which
  violates "entities contain no functions". They belong in `core/rules/expr/`.
- `sourceId` is inconsistent across data (`storm` vs `storm_sorcery`, `whisper` vs `whispers`,
  `guardian` on armorer actions). Provenance navigation depends on it being normalized.
- fighting_style_fighter/ranger/paladin pools all use id: "maneuvers".
- storm-herald-pools and buildProficiencyPool use the string "onLevelUp" instead of { type: "levelUp" }.