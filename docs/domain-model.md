# Domain Model

This document outlines the core business entities within the `src/core/entities` engine.

---

## The Character Entity

The central object representing a player character. It is a plain TypeScript data object — no class instances, no methods. All behavior lives in `src/core/rules/` pure functions.

```mermaid
classDiagram
    class Character {
        +String id
        +String icon
        +String name
        +String race
        +String alignment
        +int experiencePoints
        +CharacterClasses classes
        +AbilityScores baseAbilityScores
        +int baseMaximumHP
        +int baseSpeed
        +HitPoints hitPoints
        +Record~int,int~ currentHitDice
        +CharacterCheckState checks
        +CharacterLanguageState languages
        +ActionLimits actionLimits
        +String encounterId
        +Record~String, Acquisition~ acquisitions
        +Record~String, ChoiceInstance~ featureChoices
        +Record~String, ResourceInstance~ resources // { resourceId, spent }
        +Record~String, ModifierInstance~ statModifiers
        +CombatState? combatState
    }

    class HitPoints {
        +int currentHP
        +int currentMaximumHP
        +int temporalHP
    }

    class AbilityScores {
        +int STR
        +int DEX
        +int CON
        +int INT
        +int WIS
        +int CHA
    }

    class CharacterClasses {
        +String[] order
        +Record~String, ClassInstance~ byId
    }

    class CharacterCheckState {
        +Set~String~ proficiencies
        +Record~String, Ability~ abilityOverrides
        +AdvantageStackingRule advantageStackingRule
        +Record~String, AdvantageInstance~ passiveAdvantageInstances
    }

    class Acquisition {
        +String id
        +FeatureGrantor grantor
        +AcquisitionReason reason
    }

    class ChoiceInstance {
        +String poolId
        +String[] selectedOptionIds
    }

    Character *-- HitPoints
    Character *-- AbilityScores
    Character *-- CharacterClasses
    Character *-- CharacterCheckState : checks
    Character *-- Acquisition : acquisitions
    Character *-- ChoiceInstance : featureChoices
    Character *-- CombatState : optional, injected at runtime
```

### Grant Pipeline

`resolveGrants(character)` derives every active grant from class/subclass schedules and persisted acquisitions. It also traverses selected choice options and nested feature grants. Each result has a grant and a `GrantorRef[]` chain from the root to the immediate grantor.

Acquisitions replace direct legacy features. An acquisition identifies a feature grantor and records whether it is innate or homebrew with free-text reason data. `hydrateCharacter()` migrates legacy `features` records during reads.

### Choice Pipeline

`character.featureChoices` records which options the character has selected from each pool. Keys use `${scopeKey}/${poolId}` for slot-scoped choices. The resolved `picks` total is the sum of choice grants in the matching scope. Legacy pool-id keys are migrated lazily to the first resolved scope that grants the pool.

### Check & Proficiency Model

`character.checks` is a `CharacterCheckState`:
- `proficiencies: Set<string>` — CheckNode IDs at which the character has proficiency. A proficiency at a parent node (e.g. `savingThrow.STR`) automatically covers all descendants.
- `abilityOverrides: Record<string, Ability>` — per-node ability overrides (e.g. Deception using STR instead of CHA).
- `advantageStackingRule: "raw" | "oneToOne"` — governs how multiple advantage/disadvantage instances stack. `"raw"` = any advantage + any disadvantage = none. `"oneToOne"` = instances cancel one-for-one and the remainder wins.
- `passiveAdvantageInstances` — keyed advantage grants from features and selected options; rebuilt on every character save.

### Language Model

`character.languages: CharacterLanguageState` is `Record<string, Set<LanguageMode>>`, where `LanguageMode` is `"speak" | "read" | "write"`. Language node IDs form their own DAG in the language registry. `resolveLanguageMode(character, nodeId, mode)` walks the ancestry chain.

### Runtime vs. Persistent State

`character.combatState` is **never saved to AsyncStorage**. It is injected at runtime by `CharacterProvider` from `EncounterState.participants[character.id]`. Saving combat mutations goes through `saveEncounter`, not `saveCharacter`.

---

## The Encounter Entity

Manages the combat state for all participants in an encounter.

```mermaid
classDiagram
    class EncounterState {
        +String id
        +int currentRound
        +int currentTurnIndex
        +Record~String, CombatState~ participants
    }

    class CombatState {
        +int round
        +int currentTurnIndex
        +int initiativeOrder
        +int? initiativeRoll
        +ActionEconomy actionEconomy
        +DeathSaves deathSaves
        +StatusInstance[] statuses
        +Record~String, ActiveCombatModifier~ modifiers
        +Record~String, RuntimeModifierInstance~ runtimeModifiers
        +Record~String, AdvantageInstance~ runtimeAdvantageInstances
    }

    class ActionEconomy {
        +ResourceState actions
        +ResourceState bonusActions
        +ResourceState reactions
    }

    class DeathSaves {
        +int successes
        +int failures
    }

    EncounterState *-- CombatState : participants map
    CombatState *-- ActionEconomy
    CombatState *-- DeathSaves
```

`CombatState` is owned by `EncounterState`, not by `Character`. It is injected into `character.combatState` at runtime by `CharacterProvider` and must never be persisted as part of the `Character` record.

**Three modifier stores on `CombatState`:**
| Field | Type | Purpose |
|---|---|---|
| `runtimeModifiers` | `Record<string, RuntimeModifierInstance>` | Active timed modifiers (buffs, debuffs) with expiry conditions |
| `runtimeAdvantageInstances` | `Record<string, AdvantageInstance>` | Active timed advantage/disadvantage grants with expiry conditions |
| `statuses` | `StatusInstance[]` | Active D&D conditions (Poisoned, Grappled, etc.) that cascade modifiers and advantages via the status registry |

---

## The Feature System

Features are the mechanism by which classes, subclasses, races, feats, and homebrew content grant capabilities to a character. Features exist to grant actions, resources, modifiers, proficiencies, languages, advantages, and choice pools — they are not mechanical actors themselves.

```mermaid
classDiagram
    class FeatureTemplate {
        +String id
        +String[] tags
        +FeatureGrant[] grants
        +("full" | "partial" | "descriptive")? modeling
    }

    class FeatureGrant {
        <<discriminated union>>
        type: "resource" | "action" | "modifier" | "choice" | "proficiency" | "language" | "advantage" | "defense" | "override"
    }

    FeatureTemplate *-- FeatureGrant
```

Owner schedules live separately on class/subclass templates as `progression: Record<number, FeatureRef[]>`. A feature template has no stored level or source.

Always use `grantsOfType(feature.grants, "x")` from `src/core/rules/shared/grant-filters.ts` when filtering grants — it provides proper TypeScript narrowing for the full union including `proficiency` (which has `nodeId` instead of `id`).

---

## Resources and Overrides

```mermaid
classDiagram
    class ResourceTemplate {
        +String id
        +ResourceCategory category
        +Expr max
        +Num rank
        +Recharge recharge
        +String[] groups
        +("depleting" | "accumulating")? mode
        +Num? initial
    }
    class ResourceInstance {
        +String resourceId
        +int spent
        +number? held
    }
    class OverrideTemplate {
        +String id
        +TemplateKind kind
        +Target target
        +int priority
        +Patch[] patches
    }
    class ResolvedTemplate {
        +Template template
        +AppliedPatch[] trail
    }
    ResourceInstance --> ResourceTemplate : resourceId
    OverrideTemplate --> ResourceTemplate : patches (resolved at read time)
    ResolvedTemplate ..> OverrideTemplate : trail
```

`ResourceInstance` holds usage state. `spent` is used by depleting resources; accumulating
resources use `held` and ignore `spent`. For accumulating resources, `held ?? initial` is
preserved and clamped by the resolved max as it rises or falls. `max` and `current` are derived
from templates and character state (`engine.md`).
`OverrideTemplate`s are granted by features and options and applied at read time (`overrides.md`).

---

## The Option System

For features that offer a pool of selectable options (Fighter Runes/Maneuvers, Eldritch Invocations, Metamagic, Fighting Styles), three cooperating types model the full lifecycle from pool definition to character selection.

```mermaid
classDiagram
    class ChoicePoolTemplate {
        +String id
        +ChoiceSelectionTrigger selectionTrigger
        +String[] optionIds
        +boolean allowDuplicates
    }

    class OptionTemplate {
        +String id
        +String[] poolIds
        +OptionGrant[] grants
        +String[] tags
        +EligibilityCondition? eligibility
    }

    class OptionGrant {
        <<type alias>>
        Exclude~FeatureGrant, "choice"~
    }

    class EligibilityCondition {
        <<discriminated union>>
        type: "minCharacterLevel" | "minClassLevel" | "hasProficiency" | "lacksProficiency" | "hasFeature" | "hasOptionSelected" | "all" | "any"
    }

    class ChoiceInstance {
        +String poolId
        +String[] selectedOptionIds
    }

    class ChoiceSelectionTrigger {
        <<enumeration>>
        onLevelUp
        onLongRest
        onShortRest
        onActivation
    }

    ChoicePoolTemplate --> OptionTemplate : optionIds reference
    OptionTemplate *-- OptionGrant
    OptionTemplate --> EligibilityCondition : optional gate
    ChoicePoolTemplate --> ChoiceSelectionTrigger
    ChoiceInstance --> ChoicePoolTemplate : poolId reference
    ChoiceInstance --> OptionTemplate : selectedOptionIds reference
```

**Key design decisions:**

- `OptionGrant` is `Exclude<FeatureGrant, { type: "choice" }>` — options can grant resources, actions, modifiers, features, proficiencies, languages, advantages, defenses, and overrides, but cannot grant further choice pools. This prevents circular resolution.
- `OptionTemplate.poolIds` is a string array — an option can belong to multiple pools (e.g. `fighting_style_defense` is valid for Fighter, Paladin, Ranger, and Swords Bard). Each class defines its own pool restricting which options it includes.
- `OptionTemplate.eligibility` is an optional `EligibilityCondition` gate. `getEligibleOptionsForPool(character, poolId)` filters the pool's options by this condition automatically.
- Shared options (fighting styles, etc.) live in `src/core/data/rules/options/shared/` and are imported only by the root `options.ts` aggregator.
- `bootstrapFeatureChoices(character)` seeds `character.featureChoices` for all currently-granted pools. It never overwrites existing selections. It also prunes pools no longer granted by any active feature. Call it on every character save.
- `resetChoicesForTrigger(character, trigger)` clears `selectedOptionIds` for all pools with the matching `selectionTrigger`. Used during long/short rest flows.

---

## The Status System

D&D conditions (Poisoned, Grappled, Paralyzed, etc.) are modeled as `StatusInstance`s on `CombatState.statuses`. A `StatusTemplate` in the status registry declares what the condition grants (modifiers, advantages) via the standard `grants: FeatureGrant[]` mechanism.

```mermaid
classDiagram
    class StatusInstance {
        +String id
        +String statusId
        +String sourceId
        +ExpiryCondition[] expiryConditions
    }

    class StatusTemplate {
        +String id
        +FeatureGrant[] grants
        +ExpiryCondition[] defaultExpiry
        +DerivedStatKey? limitStat
    }

    StatusInstance --> StatusTemplate : statusId lookup
```

- `StatusInstance.id` is `${statusId}:${sourceId}`, so re-applying the same condition from the same source refreshes (replaces) it rather than stacking.
- `getStatusModifierInstances(character)` and `getStatusAdvantageInstances(character)` extract the active effects for inclusion in the modifier pool and advantage resolution respectively.
- `cascadeStatusRemoval` in `runtime-effects-helper.ts` handles any cleanup side-effects when a status expires (e.g. removing modifier instances that were explicitly bound to that status).
- Status templates may grant defenses with `{ type: "defense"; id }`. A `DefenseTemplate`
  is informational and may reference damage types, status ids, or a predicate condition.
- `TimingTrigger` includes `statusStart(statusId)` and `statusEnd(statusId)` forms.
  `applyStatus` fires start triggers and status removal fires end triggers; matching is exact
  by `statusId`.

---

## The Expiry System

All timed effects (runtime modifiers, runtime advantage instances, statuses) use `ExpiryCondition[]` to declare when they expire.

```mermaid
classDiagram
    class ExpiryCondition {
        <<discriminated union>>
        type: "endOfTurn" | "startOfTurn" | "onZeroHp" | "onAnyAction" | "onSpecificAction" | "onLongRest" | "onShortRest"
    }
```

`sweepExpiredByEvent(combatState, event)` in `expiry-helper.ts` is the single authoritative function that clears expired `runtimeModifiers`, `runtimeAdvantageInstances`, and `statuses` in one pass. Call sites should never filter these records manually.

`buildExpiryConditions(currentRound, durationRounds, endsAt, endsEarlyOn)` is the factory for constructing expiry arrays from action effects.
