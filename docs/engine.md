# Core Engine Mechanics

This document details the critical computation flows within the isolated `src/core` D&D Engine. See [`docs/rules-system.md`](rules-system.md) for the rule definition / execution graph pipeline and [`docs/modifier-system.md`](modifier-system.md) for the full modifier model.

---

## 1. Grant Resolution

`resolveGrants(character)` derives a character's complete resolved grant graph and source chains.

The engine reads class/subclass `progression` schedules, recurses through feature grants, follows selected choice options, and starts feature roots from `character.acquisitions`. It returns an array of `{ grant, chain }` values and does not persist derived results.

The chain is ordered from the root grantor to the feature or option that immediately produced the grant. For duplicate sources to the same effect, downstream helpers preserve every chain while de-duplicating the effect by its registered id.

## 2. Character Stat Resolution

The stat resolver computes a character's final numbers by combining their base stats with all active modifiers. It runs in two phases.

### Phase 1 — Base Resolution (`resolveBase`)

`resolveBase(character, runtimeModifiers?)` in `src/core/entities/rules/resolved-base.ts`:

1. Computes the raw ability scores and proficiency bonus from the character record.
2. Collects the full modifier pool: `character.statModifiers` + status-derived modifiers + any runtime combat modifiers passed in.
3. Re-evaluates formula-based modifier values against the **raw** base (formulas cannot see each other here — no circular dependency).
4. Resolves the six ability scores and proficiency bonus, applying stacking rules and the priority-ordered math pipeline.
5. Returns `{ base: ResolvedBase, stats: Map<string, ResolvedStat> }`.

`ResolvedBase` (`{ abilityScores, proficiencyBonus }`) is then passed as input to Phase 2.

### Phase 2 — Full Stat Resolution (`resolveAllStats`)

Called via `resolveOutOfCombat(character)` or `resolveInCombat(character, encounterState)`:

1. Iterates every registered `StatModel`: all `check` nodes (skills, saves, tools), all `derived` keys (`maxHp`, `speed`, `initiative`, `ac`, `spellAttackModifier`, `spellSaveDC`, `concentrationLimit`, `proficiencyBonus`), and all `spellcasting` sources.
2. For each model, computes the base value (`getBaseValue`) using the `ResolvedBase` from Phase 1.
3. Gathers matching modifiers from the refreshed pool via `matchesStatTarget`.
4. For `check`-type stats, re-evaluates formula modifiers with `targetNodeId` injected so that per-node formulas (e.g. Fire Rune: "add PB only for proficient tools") resolve correctly per node.
5. Applies `resolveStat` — condition filtering → stacking rules → priority-sorted math pipeline.
6. Returns `ResolvedCharacter { stats: Map<string, ResolvedStat> }`.

```mermaid
flowchart TD
    subgraph Phase1 [Phase 1 — resolveBase]
        RawScores[(Raw Ability Scores)]
        RawPB[(Raw Proficiency Bonus)]
        Pool1[Collect Modifier Pool]
        Refresh1[Re-evaluate Formulas at Raw Base]
        ResolveAbilities[Resolve 6 Ability Scores]
        ResolvePB[Resolve Proficiency Bonus]
    end

    subgraph Phase2 [Phase 2 — resolveAllStats]
        AllModels[Iterate All StatModels]
        GetBase[getBaseValue per model]
        GatherMods[matchesStatTarget — gather relevant modifiers]
        ResolveStat[resolveStat: filter conditions → stack → sort → math]
        Output[(ResolvedCharacter stats map)]
    end

    RawScores --> Pool1
    RawPB --> Pool1
    Pool1 --> Refresh1
    Refresh1 --> ResolveAbilities
    Refresh1 --> ResolvePB
    ResolveAbilities --> Phase2
    ResolvePB --> Phase2

    AllModels --> GetBase
    GetBase --> GatherMods
    GatherMods --> ResolveStat
    ResolveStat --> Output
```

### The `resolveStat` Math Pipeline

`resolveStat(statId, baseValue, modifiers, evaluationContext)` in `src/core/systems/stats/resolve-stats.ts`:

1. Filter modifiers whose `condition` is satisfied by the `EvaluationContext`.
2. Apply stacking rules (`applyStackingRules`): modifiers with the same `effectId` keep only the strongest (or lowest for `CAP`). Modifiers without `effectId` are independent.
3. Sort by `priority` ascending.
4. Apply math in priority order:

| `ModifierType` | Operation |
|---|---|
| `SET` | `finalValue = mod.value` |
| `MULTIPLICATIVE` | `finalValue *= mod.value` |
| `ADDITIVE` | `finalValue += mod.value` |
| `FLOOR` | `finalValue = Math.max(finalValue, mod.value)` |
| `CAP` | `finalValue = Math.min(finalValue, mod.value)` |

Default priorities: `SET=100, MULTIPLICATIVE=200, ADDITIVE=300, FLOOR=400, CAP=500`. Lower number runs first.

The result is floored to an integer: `Math.floor(finalValue)`.

---

## 3. Action Execution

`executeAction(action, { character, dispatch })` in `src/core/systems/combat/action-execution/take-action.ts` is the synchronous, pure function that applies a single action's effects to a character and dispatches the updated character.

```mermaid
flowchart TD
    Start([executeAction called])
    ActionEconomy[onActionTaken — sweeps expiry for onAnyAction]
    EffectsLoop{For each effect}
    ModRes[modifyResource — applyResourceDelta]
    ApplyMod[applyModifier — instantiateModifier → applyStackingRule → buildExpiryConditions → applyRuntimeModifier]
    ApplyAdv[applyAdvantage — buildExpiryConditions → applyRuntimeAdvantage]
    ApplyStatus[applyStatus — getStatusTemplate → buildExpiryConditions → applyStatus]
    EndEff[endEffects — removeStatusesById / revokeRuntimeEffectsBySource]
    DecAction[decreaseActionResource if economy slot]
    Dispatch([dispatch updated character])

    Start --> ActionEconomy
    ActionEconomy --> EffectsLoop
    EffectsLoop --> ModRes
    EffectsLoop --> ConvRes
    EffectsLoop --> ApplyMod
    EffectsLoop --> ApplyAdv
    EffectsLoop --> ApplyStatus
    EffectsLoop --> EndEff
    ModRes --> DecAction
    ConvRes --> DecAction
    ApplyMod --> DecAction
    ApplyAdv --> DecAction
    ApplyStatus --> DecAction
    EndEff --> DecAction
    DecAction --> Dispatch
```

### `ActionInstance` Effect Types

| Effect type | What it does |
|---|---|
| `modifyResource` | Adds/subtracts from `character.resources[resourceId].current` |
| `applyModifier` | Instantiates `ModifierTemplate`(s), applies stacking policy, injects into `combatState.runtimeModifiers` with expiry |
| `applyAdvantage` | Injects `AdvantageInstance`(s) into `combatState.runtimeAdvantageInstances` with expiry |
| `applyStatus` | Applies a `StatusInstance` to `combatState.statuses`; respects `limitStat` cap |
| `endEffects` | Removes statuses by `statusId` and/or revokes all runtime effects from given `sourceId`s |
| `heal` | Restores deterministic owner HP, clamped to maximum HP, and resets death saves at 0 HP |
| `gainTempHp` | Sets owner temporary HP to the maximum of its current value and the requested amount |

### `ActionDuration`

`action.duration` replaces the old `actionSlot` field:
- `{ kind: "economy"; slot: "action" | "bonusAction" | "reaction" }` — consumes an action economy slot.
- `{ kind: "free" }` — no slot consumed.

### `ActionBoard`

`action.boards: ActionBoard[]` declares where the action renders in the UI (combat board, character sheet, etc.). This is purely a UI concern — it has no effect on economy or rule resolution.

---

## 4. Combat Turn Flow

The `EncounterState` (persistence shape) tracks `currentRound`, `currentTurnIndex`, and `participants: Record<string, CombatState>`. Turn advancement is handled by the UI layer updating these fields and calling `saveEncounter`.

Expiry sweeps on `CombatState` happen at turn events:
- **`turnStarted`** — sweeps modifiers/advantages/statuses with `startOfTurn` expiry at the current round.
- **`turnEnded`** — sweeps those with `endOfTurn` expiry.
- **`longRest`** / **`shortRest`** — sweeps rest-scoped effects via `sweepExpiredByEvent`.

All sweeps go through `sweepExpiredByEvent(combatState, event)` in `expiry-helper.ts`. Never filter `runtimeModifiers`, `runtimeAdvantageInstances`, or `statuses` manually.

---

## 5. Advantage Resolution

`resolveAdvantageState(character, nodeId)` in `src/core/rules/character/advantage-helper.ts` returns `"advantage" | "disadvantage" | "none"` for a given CheckNode:

1. Collects all applicable `AdvantageInstance`s across three sources:
   - `character.checks.passiveAdvantageInstances` (permanent + feature-derived grants)
   - `character.combatState.runtimeAdvantageInstances` (timed combat grants)
   - Status-derived advantage from `getStatusAdvantageInstances(character)`
2. Filters to instances whose `nodeId` is in the CheckNode ancestry chain.
3. Filters by `condition` (using `evaluateCondition`).
4. Applies the `advantageStackingRule`:
   - `"raw"`: any advantage + any disadvantage → `"none"`.
   - `"oneToOne"`: instances cancel one-to-one; remainder wins.

Passive advantage instances are rebuilt on every character save by `buildCharacterAdvantageInstances(character)`, which merges feature-derived and choice-derived grants over the preserved manual instances. Feature/option-sourced instances are fully replaced (deterministic re-derive), manual instances are preserved.

## 6. Resources: state vs derived

`ResourceInstance` stores `{ resourceId, spent }` for depleting resources and may also store
`{ resourceId, held }` for accumulating resources.

```text
max     = evaluate(resolvedTemplate.max)      // Expr; class level, ability, tables, overrides
depleting current = max - spent (floored at 0)
accumulating current = min(held ?? initial, max) (floored at 0)
```

Accumulating resources preserve held quantity when `max` rises and clamp reads when `max`
falls. Recharge operates on `held`; `spent` is deleted and ignored for accumulating instances.
`initial` defaults to `0` and is allowed only for accumulating resources.

Rests and turn triggers call restoreResources(character, triggers). For each instance it reads
the resolved recharge, picks the first rule matching a trigger (in priority order; a long rest
tries longRest first, then shortRest), checks when against the resource's current value, then
updates `spent` or `held` through `setResourceCurrent`. Unbounded resources are skipped.
`applyTimingTriggers` also clears matching choice pools.

## 7. Actions: derived

`Character` does not store actions. `getActiveActionIds(character)` returns defaults, then feature
grants, then choice grants. `resolveActiveActions(character, overrides?)` resolves each through
`resolveTemplateWith("action", …)`. A granted id that is not registered warns and is skipped.

`isActionAvailable` requires action economy **and** every resource effect to be satisfiable. A
missing resource instance means unavailable, not an exception.

## 8. Phase 1 primitive inventory

Phase 1 establishes these modeled primitives:

- **Accumulating resources**: `ResourceInstance.held` retains the held quantity; `spent` is deleted and ignored, and reads clamp to the resolved max.
- **Unlimited uses**: `E.unbounded()` is a JSON-safe expression that evaluates to runtime `Infinity`; templates reject non-finite number literals.
- **Variable costs**: a selected `costOption` scopes named parameters for payment and effect expressions, with integrity validation for declared params.
- **Defenses and status timing**: defense grants combine resistance, vulnerability, immunity, and condition immunity; status start/end timing triggers apply lifecycle behavior.
- **HP effects**: owner-only deterministic `heal` and `gainTempHp` effects use resolved maximum HP expressions; rolled healing remains manual.
- **Movement and senses**: movement-mode and sense models resolve in tiered stat passes with open localized IDs and exact target matching.

These primitives do not double-count gap inventory hits: each hit is assigned once to its primary ownership cluster.

## 9. Overrides

See `overrides.md`. Consumers read resolved templates, never raw ones, wherever a behaviour can be
overridden (currently resources and actions).

---

## 10. Resting and turns

- `takeLongRest` and `takeShortRest` (`core/rules/character/resting.ts`) and
  `takeNaturalLongRest` restore resources by trigger via `applyTimingTriggers` /
  `restoreResources`. A long rest restores `longRest` and `shortRest` rules.
- `endCombat` lives in `core/rules/combat/combat-helper.ts`.
- Turn boundaries: `onStartTurn` sweeps expired effects, then recharges `roundStart`/`turnStart`;
  `onEndTurn` sweeps, then recharges `turnEnd`.
