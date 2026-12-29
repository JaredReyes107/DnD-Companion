# Grant and Acquisition Model

This document describes the grant model currently implemented by the core engine.

## Concepts

- **Grantor**: a path that can be the source of a grant. The resolver supports class slots, subclasses, features, selected options, and acquisitions.
- **Feature**: reusable content that grants resources, actions, modifiers, choices, proficiencies, languages, advantages, overrides, or other features.
- **Grant**: an edge from a grantor to a mechanical effect.
- **Acquisition**: a persisted character root describing that the character has acquired a feature and why.
- **Resolved grant**: a grant together with the root-to-immediate-grantor path that produced it.

Nothing derived by `resolveGrants()` is stored on `Character`.

## Resolution

`resolveGrants(character)` is the single graph walker for class schedules, features, selected options, and acquisitions. It:

1. Adds class-slot and subclass schedule entries up to each class instance's level.
2. Recurse through `{ type: "feature"; id }` grants.
3. Resolves selected options under `{ type: "choice"; id, picks? }` grants.
4. Adds acquisition roots from `character.acquisitions`.
5. Guards cycles and stops expansion at a depth limit of eight.

The resolver is pure and does not read storage or React state. It does not import the predicate evaluator.

```ts
type GrantorRef =
  | { kind: "class-slot"; instanceId: string; classId: string; level: number }
  | { kind: "subclass"; subclassId: string; level: number }
  | { kind: "feature"; id: string }
  | { kind: "option"; id: string; poolId: string }
  | { kind: "acquisition"; id: string };

type ResolvedGrant = {
  grant: FeatureGrant;
  chain: GrantorRef[];
};

resolveGrants(character): ResolvedGrant[];
```

Each entry keeps a separate path. For example, if Rogue 7 and Monk 7 both grant Evasion, the result contains two resolved feature grants or more than one source chain for downstream effects. Consumers de-duplicate effects as appropriate (for example, modifiers by `templateId`) while retaining every source path.

## Class and Subclass Schedules

Class and subclass templates use `progression: Record<number, FeatureRef[]>`. A `FeatureRef` is a feature id or an entry with `appliesTo: "primary" | "multiclass"`.

The schedule controls when a feature is present. The feature template contains reusable content and grants, not owner level or source metadata.

## Choices

Choice grants reference a choice-pool id and may declare `picks?: Num`. Picks are additive across grants that share the same slot and pool scope.

Runtime selections use:

```ts
type ChoiceInstance = {
  poolId: string;
  selectedOptionIds: string[];
};
```

The active key is `${scopeKey}/${poolId}`, where a class scope is `class:${instanceId}`. Legacy pool-id keys are re-keyed lazily to the first resolved scope that grants that pool.

## Acquisitions

Acquisitions are character-owned roots:

```ts
type Acquisition = {
  id: string;
  grantor: { kind: "feature"; id: string };
  reason:
    | { kind: "innate" }
    | { kind: "homebrew"; label: string; note?: string };
};
```

`Character.acquisitions` replaces the former `Character.features` storage. `hydrateCharacter()` migrates legacy feature records: legacy entries with a free-text source are stored as homebrew acquisitions; entries without a usable source become innate acquisitions.

## Finding What Granted an Effect

Call `resolveGrants(character)` and filter the resolved entries by grant kind and id:

- resource: `grant.type === "resource" && grant.id === resourceId`
- action: `grant.type === "action" && grant.id === actionId`
- modifier: `grant.type === "modifier" && grant.id === modifierId`
- proficiency: `grant.type === "proficiency" && grant.nodeId === nodeId`
- language: `grant.type === "language" && grant.nodeId === nodeId`
- advantage: `grant.type === "advantage" && grant.id === advantageId`
- defense: `grant.type === "defense" && grant.id === defenseId`
- override: `grant.type === "override" && grant.id === overrideId`
- nested feature: `grant.type === "feature" && grant.id === featureId`

The `chain` on each match is the source path. It is ordered from the root grantor to the immediate grantor.

Feature templates may set `modeling: "full" | "partial" | "descriptive"` as authoring metadata.
It does not change grant resolution. Defense grants are resolved like other Feature/Option
grants and reference a `DefenseTemplate` by id.
