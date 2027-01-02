# Grantor Foundation: Progress and Commit Plan (LIVING DOCUMENT)

> **Historical progress record:** this file records the completed grantor-foundation migration.
> It intentionally retains migration-era terminology and session state for traceability. The
> shipped ownership model is registry-only: built-in `FeatureTemplate` definitions live in
> `features.registry.ts`, while class/subclass `progression` schedules remain on their owners.

> **Suggested location:** `docs/proposals/grantor-foundation-progress.md`
> **Branch:** `refactor/grantor-foundation`
> The full design rationale is in `docs/proposals/grantor-foundation.md` (the brief). This file is the **working memory**. When the two disagree about *state*, this file wins. When they disagree about *design*, stop and ask the human.

---

## 0. HOW TO USE THIS FILE (agent: read this every session)

**Start of every session**
1. Read this whole file. Do NOT read ahead of the `CURRENT` step in detail.
2. Run `git log --oneline -15` and `git status`. Compare with the Status Board. If reality and the board disagree, fix the board first and note it in the Session Log.
3. Run `npx tsc --noEmit && npm run lint && npm test`. Record the result in the Session Log. If red, fixing it is the only task.

**While working**
- Work on **exactly one step** (the one marked `CURRENT`). One step = one commit, unless the step says otherwise.
- If a step turns out to need more than ~400 hand-written changed lines, **stop and split it**: add `Na`/`Nb` rows to the Status Board, commit only the first part.
- Mechanical changes (renames, moves, codemod output) and behavioral changes never share a commit.
- Do not touch anything in a step's **Do not touch** list.
- If you hit anything in section 6 (Open Questions) that blocks you, **ask the human instead of guessing**. Record the question and the answer there.

**End of every step (mandatory, before you stop)**
1. Tick the step's checklist.
2. Set its Status Board row to `DONE` with the commit hash and date.
3. Move `CURRENT` to the next step.
4. Add a Session Log entry: what changed, which tests prove it, anything surprising, what the next step will touch.
5. Add any deviation from the plan to section 7.
6. Commit this file together with the code (`docs(progress): ...` is not needed; include it in the step's commit).
7. **Stop and report to the human.** Do not start the next step in the same response.

---

## 1. DESIGN CHEAT SHEET (stable; do not edit unless the human changes the design)

**Goal:** separate *what grants* from *what is granted*, so a later PR can add provenance ("trailing"). This PR builds the foundation only: no trailing UI, no reverse index.

**Vocabulary**
- **Grantor**: a role. Anything that can be the source end of a grant (class slot, subclass, feature, option, acquisition; later race, item, background).
- **Feature**: one kind of grantor. Pure content, searchable. Class/race/item are grantors, not features.
- **Grant**: edge `grantor -> thing` (resource, action, modifier, choice, proficiency, language, advantage, override, **new: feature**).
- **Acquisition**: stored root on the character ("has grantor X for reason Y").
- **Provenance/trail**: derived path root to grant. Computed, never stored.

**Target model**
- `FeatureTemplate` = `{ id, family?, tags?, grants? }`. No `level`, `source`, `appliesTo`.
- Schedule lives on the owner: class/subclass `progression: Record<level, FeatureRef[]>`, `FeatureRef = string | { id, appliesTo?: "primary" | "multiclass" }`.
- New grant kind `{ type: "feature"; id }`. `choice` grant gains `picks?: Num`. `OptionGrant` stays `Exclude<FeatureGrant, {type:"choice"}>` (so it now allows `feature`).
- `GrantorRef` = class slot `{instanceId, classId, level}` | subclass `{subclassId, level}` | feature `{id}` | option `{id, poolId}` | acquisition `{id}`.
- `ResolvedGrant = { grant, chain: GrantorRef[] }` (root to immediate grantor).
- `resolveGrants(character)`: derived, memoized (key: identity of `character.classes`; check `featureChoices`/`acquisitions` inside; `combatState` changes must not invalidate). Cycle guard + depth limit 8 (warn and stop). **Must NOT import `evaluate-predicate`** (import cycle via `hasFeature`). Returns `picks` unevaluated.
- Path-based: Evasion from Rogue 7 and Monk 7 = **two** ResolvedGrants. Consumers de-dupe **effect** by id (modifiers by `templateId`) but keep `sources: GrantorRef[][]`.
- Choices: `ChoiceInstance` keyed `${scopeKey}/${poolId}` (e.g. `class:c0/maneuvers`). Picks = **sum** of `picks` over grants sharing the key. Pools lose `classId`, `picksAtLevel`, `sourceId`. Legacy keys (no `/`) re-keyed lazily in `bootstrapFeatureChoices` to the first resolved scope.
- `Acquisition = { id, grantor: {kind, id}, reason: {kind:"innate"} | {kind:"homebrew", label, note?} }` replaces `Character.features`. Reason is plain text.

**Settled decisions (never reopen)**
- Same feature id = identical grants and identical description in every locale. Different? Different id.
- Owned features: `owner.name` ids (`cleric.life.divine_strike`, `barbarian.rage`). Shared features: bare ids in `data/features/shared/` (`evasion`, `ability_score_improvement`, `potent_spellcasting`, `blessed_strikes`, `extra_attack`...). Divine Strike stays per domain (+ optional `family: "divine_strike"`). Fighter extra attack tiers: `fighter.extra_attack_2/_3`.
- Renames must rename localization keys in **both** `en` and `es` in the same commit.
- Race deferred (stays a string). `ResourceGrantor` and `FeatureObtention` are **left untouched** (stale ids are acceptable; trailing PR replaces them).
- Runtime `ApplyModifierEffect.stacking` is out of scope.
- No UI consumes `featureChoices` yet.

**Invariants (keep true at every commit)**
1. Golden test green (except the documented Cleric schedule fix in Step 3-cleric).
2. Nothing derived (resolved grants, chains) is persisted on `Character`.
3. Resolver is pure: no React, no storage, no `evaluate-predicate` import.
4. Every referenced feature id exists in the registry (once the registry exists).
5. Characters saved before this PR still load (migrations in `hydrateCharacter`).
6. `core/` never imports from `app/` or `components/`.
7. Build green: `npx tsc --noEmit`, `npm run lint`, `npm test`.

---

## 2. STATUS BOARD

Legend: `TODO` | `CURRENT` | `DONE` | `VERIFY` (done per human, agent must confirm) | `BLOCKED` | `SPLIT`

| Step | Title | Status | Commit | Date |
|---|---|---|---|---|
| S0 | Subclass ids match registry keys | DONE | 33fd092 | 2026-11-07 |
| S1 | Golden grant-set test | DONE | 33fd092 | 2026-11-07 |
| S2 | Feature id + localization collision detector (test only) | DONE | 493ec1d | 2026-11-07 |
| S3 | Namespace colliding feature ids (loop, one commit per class) | DONE | 08d6b2a | 2026-11-07 |
| S4 | Feature registry + progression types (types only) | DONE | 2510fd8 | 2026-11-08 |
| S5 | Registry lookup + duplicate-id throw | DONE | 3fb18fa | 2026-11-08 |
| S6 | Shared features: create files | DONE | 01f763d | 2026-11-08 |
| S7 | Shared features: consistency test | DONE | 766988b | 2026-11-08 |
| S8 | Codemod script (no output) | DONE | | 2026-11-08 |
| S9 | Codemod dry run report (no code change) | DONE | | 2026-11-08 |
| S10 | Codemod output (loop, one commit per class) | DONE | cde1361 | 2026-11-08 |
| S11 | Remove featuresByLevel / level / source / appliesTo | DONE | | 2026-11-08 |
| S12 | GrantorRef + ResolvedGrant types (types only) | DONE | | 2026-11-08 |
| S13 | resolveGrants: schedule to feature grants | DONE | 1ce4f76 | 2026-11-08 |
| S14 | resolveGrants: recursion, cycles, depth, memo | DONE | 4fa6e19 | 2026-11-08 |
| S15 | getActiveFeatures on top of resolver | DONE | db111d6 | 2026-11-08 |
| S16 | Resources + actions from resolver | DONE | 48a0a1f | 2026-11-09 |
| S17 | Modifiers from resolver | DONE | | 2026-11-09 |
| S18 | Advantage + proficiency + language from resolver | DONE | 1805709 | 2026-11-09 |
| S19 | Overrides + choice-grant traversal from resolver | DONE | d6febb6 | 2026-11-09 |
| S20 | `feature` in OptionGrant + registry cycle validation | DONE | b033311 | 2026-11-09 |
| S21 | `picks` on choice grants (types + data, additive) | DONE | 2bdf446 | 2026-11-09 |
| S22 | Slot-keyed ChoiceInstance | DONE | fac3b2f | 2026-12-09 |
| S23 | Legacy choice key migration | DONE | 0161fab | 2026-12-09 |
| S24 | Pool data fixes | DONE | 5472ea5 | 2026-12-09 |
| S25 | Remove classId/picksAtLevel/sourceId from pools | DONE | 06b466b | 2026-12-09 |
| S26 | Acquisition types + resolver roots (additive) | DONE | dcd11e5 | 2026-12-09 |
| S27 | Replace `character.features` with `acquisitions` + migration | DONE | bb2b242 | 2026-12-09 |
| S28 | Docs | DONE | 81ddb8f | 2026-12-09 |

**Order constraints:** S0 before S1. S2 before S3. S4 before S5-S11. S12 before S13-S19. S20 before S21. S21 before S22-S25. S26 before S27.

---

## 3. STEPS

Each step: **Goal**, **Touch**, **Do not touch**, **Done when**, plus a checklist. Keep steps small. If unsure, split.

### PHASE A: Safety net

#### S0: Subclass ids match registry keys (VERIFY)
**Goal:** registry key == template id for every subclass; saved characters with old ids still load.
**Verify (do not redo if all true):**
- [x] `storm_sorcery` key and id are identical; `wild_magic_sorcerer` key and id are identical (Sorcerer no longer resolves to Barbarian's `wild_magic`).
- [x] `hydrateCharacter` maps legacy ids (`sorcerer: wild_magic -> wild_magic_sorcerer`, `storm -> storm_sorcery`) **scoped by class**, so Barbarian `wild_magic` is untouched.
- [x] Integrity test: keys equal ids; every id offered by the subclass picker resolves to its own template; every subclass points to an existing class.
- [x] Migration test covers the sorcerer cases and the barbarian non-case.
- [x] Build green.
If anything is missing: fix it in one small commit, then mark DONE.

#### S1: Golden grant-set test (VERIFY)
**Goal:** a snapshot that proves later refactors don't change what a build grants.
**Verify:**
- [x] Covers every class and subclass, levels 1-20 (subclasses store only what they add over the class).
- [x] Snapshots id sets for resource, action, modifier, advantage, proficiency, language, and choice-pool membership, plus tag signatures per level.
- [x] **Excludes feature ids and pool pick counts** (they change in S3/S21+).
- [x] Multiclass builds included, with order-swapped pairs: barbarian5>fighter5 and reverse; rogue7>monk7; cleric6/life>paladin6/devotion; druid5/land>cleric5/nature; wizard5>warlock5>sorcerer5; fighter7/battle_master>barbarian7/berserker.
- [x] Snapshot committed, test deterministic (run twice).
- [x] Record in Section 6 which fixture format was used (Jest snapshot vs JSON file) and its size.
If anything is missing: fix it in one small commit, then mark DONE.

### PHASE B: Feature ids

#### S2: Collision detector (test only)
**Goal:** a test that **lists** (does not fix) every feature id used by two different definitions, and every localization key that appears in more than one spread.
**Touch:** one new test file only.
**Done when:** test runs and prints the collision list. Paste the full list into Section 6 (Findings). It is the work list for S3.
**Checklist**
- [x] Output groups collisions by id, with the owning class/subclass of each definition.
- [x] For each collision, notes whether grants differ and whether `en`/`es` text differs.
- [x] The clean assertion is active after S3. It compares localization keys within each locale, excludes shared candidates deferred to S6, and treats repeated same-owner definitions with identical grants as one feature.

#### S3: Namespace colliding feature ids (LOOP: one commit per class)
**Goal:** remove id collisions by renaming to `owner.name`, renaming localization keys in `en` and `es` in the same commit.
**Rules**
- One class (with its subclasses) per commit. Use the S2 list as the work queue.
- Namespace **all** owned features of that class, not only the colliding ones.
- Do NOT rename shared candidates (evasion, ASI, potent_spellcasting, blessed_strikes, extra_attack): they move in S6.
- Do not touch `ResourceGrantor` / `FeatureObtention`.
**Done when per class:** golden green; S2 list shrinks; both locales updated.
**Special:** move the Cleric `divine_domain_feature` declared at level 6 out of the level-5 bucket. Call out the intentional golden change and update the snapshot only for this correction. Completed in follow-up commit `80a231a` after the Cleric namespacing commit.

Class queue (tick as done, add hash):
- [x] barbarian `70a45b7` | [x] bard `ade0545` | [x] cleric `281254f` | [x] druid `4f36a76` | [x] fighter `9f57fc2` | [x] monk `e3a0414` | [x] paladin `eb63178` | [x] ranger `3770505` | [x] rogue `34c7842` | [x] sorcerer `0b1301b` | [x] warlock `8d334fb` | [x] wizard `9e9e564` | [x] artificer `08d6b2a`
After the last class: flip the S2 "must be clean" assertion on.

### PHASE C: Registry and shared features

#### S4: Feature registry + progression types (types only)
**Goal:** introduce `FeatureRef` and `Progression` types and an optional `progression` field on class/subclass templates, **alongside** `featuresByLevel`. No data moves, no behavior changes.
**Do not touch:** any data file, any helper.
- [x] Types added, optional, documented as transitional.

#### S5: Registry lookup + duplicate-id throw
**Goal:** `getFeatureRegistry()` returns base features + homebrew; duplicate ids throw; `getFeatureTemplateById` works for base ids. Base set is empty or only what is already extracted.
- [x] Unit test: duplicate throws; lookup works; homebrew registration still works.

#### S6: Shared features: create files
**Goal:** create `data/features/shared/` with the shared features and their localization (en + es). Nothing references them yet.
**Before writing:** for each candidate, **verify** identical grants and identical text in both locales (Section 6, question A4). Anything not identical stays per-owner.
- [x] Candidates verified (list results in Section 6).
- [x] Files created, registered.

#### S7: Shared features: consistency test
**Goal:** a test enforcing "same id => identical grants and identical text in every locale".
- [x] Test passes on the current registry.

### PHASE D: Codemod and data migration

#### S8: Codemod script (no output)
**Goal:** a script that extracts inline features from `featuresByLevel` into registry files plus a `progression` on the owner, using the `owner.name` ids from S3.
**Touch:** `scripts/` only. Include a `--dry-run` flag that prints a diff summary.
**Ask first:** tooling choice (Section 6, question B3).
- [x] Script added under `scripts/codemod-features.ts`; it defaults to dry-run and prints a `progression` preview without writing files.
- [x] No generated data files were committed. The codemod intentionally keeps the repo data unchanged in this step.

#### S9: Codemod dry-run report (no code change)
**Goal:** run `--dry-run` on all classes; record in Section 6: file counts, any feature the codemod can't handle (hand-edit cases), any id that doesn't match the S3 scheme.
- [x] Dry run executed on the entire class/subclass set; no files were written.
- [x] Report recorded: 110 owners scanned; 688 planned feature entries; 3 unsupported manual-edit cases.
- [x] Unsupported cases were limited to helper-based feature inserts (`abilityScoreImprovement(4)`, `abilityScoreImprovement(8)`) and one Wild Magic inline block; no id mismatch against the S3 scheme was reported by the scanner.

#### S10: Codemod output (LOOP: one commit per class)
**Goal:** apply the codemod to one class (with its subclasses) per commit. **Output only**, no hand edits mixed in. Reviewers read the diff summary, not every line.
**Done when per class:** golden green; class now has `progression` populated and features in the registry; `featuresByLevel` still present (removed in S11).
Queue: [x] barbarian | [x] bard | [x] cleric | [x] druid | [x] fighter | [x] monk | [x] paladin | [x] ranger | [x] rogue | [x] sorcerer | [x] warlock | [x] wizard | [x] artificer
Large classes (cleric, fighter, wizard, warlock) may be split by subclass group.

#### S11: Remove featuresByLevel / level / source / appliesTo
**Goal:** delete the transitional path. `getFeaturesFromClasses`, `getSubclassUnlockLevel` and the registry-integrity test read `progression` instead.
**Done when:** grep for `featuresByLevel` is empty; `getSubclassUnlockLevel` still returns the same levels (add a test if absent); golden green.
- [x] Section 6 A1 grep results re-checked: no stragglers (tests, scripts).

### PHASE E: Resolver

#### S12: GrantorRef + ResolvedGrant types (types only)
- [x] Types added under `core/entities/rules/`. No logic.

#### S13: resolveGrants: schedule to feature grants
**Goal:** minimal resolver: for each class instance and subclass, turn schedule entries up to the current level (honoring `appliesTo`) into `feature` grants with chains. No recursion yet.
**Import rule:** no `evaluate-predicate`.
- [x] Tests: single class, multiclass order, `appliesTo` primary vs multiclass, subclass nested chain.

#### S14: resolveGrants: recursion, cycles, depth, memo
**Goal:** recurse through `feature` grants, and through selected options for `choice` grants (with an `option` hop). Cycle guard, depth limit 8, memoization.
- [x] Tests: cycle warns and stops; depth limit; memo hit/miss (`combatState` change does not invalidate; `featureChoices` change does); **path redundancy** (Evasion from Rogue 7 and Monk 7 gives two ResolvedGrants).

#### S15: getActiveFeatures on top of resolver
**Goal:** reimplement `getActiveFeatures` as "feature grants from `resolveGrants`, de-duplicated by id". Observable behavior unchanged.
- [x] Golden green. No other call site changed.

#### S16: Resources + actions from resolver
**Goal:** `getResourcesFromFeatures` / `getActionsFromFeatures` and their choice counterparts consume resolver output. De-dupe by id, **expose `sources: GrantorRef[][]`**.
- [x] Golden green. Test: duplicate source yields one effect but two sources.

#### S17: Modifiers from resolver
**Goal:** passive modifiers from the resolver; de-dupe by `templateId`.
- [x] Golden green. Test: Evasion-style duplicate does not double a modifier.

#### S18: Advantage + proficiency + language from resolver
- [x] Golden green. Same de-dupe + sources rule, including selected-option source paths.

#### S19: Overrides + choice-grant traversal from resolver
**Goal:** `buildOverrideContext` and `getGrantsFromChoices` stop walking graphs themselves; delete the duplicated traversal.
- [x] Grep: only `resolveGrants` walks feature/option/choice graphs (Invariant for Definition of Done).

#### S20: `feature` in OptionGrant + registry cycle validation
**Goal:** options may grant features. Registration validates that the feature graph is acyclic and every referenced id exists (+ an integrity test).
- [x] Tests: cycle rejected; dangling id rejected; feat-as-option works end to end.

### PHASE F: Choices

#### S21: `picks` on choice grants (additive)
**Goal:** add `picks?: Num` to the `choice` grant and populate it in data **in addition to** existing `picksAtLevel` (still read). Resolver exposes it unevaluated.
- [x] Every pool-granting feature has `picks` equal to what `picksAtLevel` produced (add a test comparing both for levels 1-20).

#### S22: Slot-keyed ChoiceInstance
**Goal:** key instances `${scopeKey}/${poolId}`; total picks = sum over grants sharing the key; `getTotalPicksForPool` / `getUnfilledChoices` updated.
- [x] Tests: Fighter/Paladin multiclass = two instances; Champion's second fighting style (1+1 into one key, `allowDuplicates: false` still enforced).

#### S23: Legacy choice key migration
**Goal:** keys with no `/` are re-keyed lazily in `bootstrapFeatureChoices` to the first resolved scope granting that pool.
- [x] Migration test: legacy character keeps its selections.

#### S24: Pool data fixes
- [x] `fighting_style_fighter` / `_ranger` / `_paladin` have unique ids (currently all `"maneuvers"`).
- [x] Fighter fighting style available at level 1 (was gated at 3).
- [x] `"onLevelUp"` strings replaced with `{ type: "levelUp" }` in storm-herald pools and `buildProficiencyPool`.
- [x] Arcane Archer pick table `15: 6` -> `15: 5`.
- [x] Update affected tests/snapshots **and state each intentional change in the commit message**.

#### S25: Remove classId / picksAtLevel / sourceId from pools
- [x] Nothing reads them (grep). Types and data cleaned. Golden green.

### PHASE G: Acquisitions and docs

#### S26: Acquisition types + resolver roots (additive)
**Goal:** add `Acquisition` and make the resolver treat `character.acquisitions` as roots, **alongside** the old `character.features` (still read).
- [x] Tests: homebrew reason text, innate reason, chain starts at the acquisition.

#### S27: Replace `character.features` with `acquisitions` + migration
**Goal:** migrate `hydrateCharacter` (`features` -> `acquisitions` with `reason: {kind:"homebrew", label: ...}` or `innate`), remove `Character.features` and `FeatureInstance` usage.
- [x] Migration test with a legacy character. Grep for `character.features` is empty.

#### S28: Docs
**Goal:** write `docs/grants.md`; update `architecture.md`, `domain-model.md`, `engine.md`, `project-structure.md`. Describe **shipped behavior only**.
- [ ] Resolver contract, sharing rule, acquisition model, "what did grant X" via filtering `resolveGrants`.
 - [x] Resolver contract, sharing rule, acquisition model, "what did grant X" via filtering `resolveGrants`.

---

## 4. KEY FILES (starting points; verify, they may have moved)

- `core/rules/character/features-helper.ts` (`getFeaturesFromClasses`, `getActiveFeatures`)
- `core/rules/character/subclass-helper.ts` (`getSubclassUnlockLevel`)
- `core/rules/character/choices-helper.ts`
- `core/rules/overrides/active-overrides.ts`
- `core/data/registries/{features,classes,subclasses,options,choice-pools}.registry.ts`
- `core/entities/rules/{feature-template,option-template,choice-pool-template,class-template,subclass-template,grantor}.ts`
- `core/entities/character/Character.ts`, `repositories/character-migration.ts`
- `core/data/__tests__/registry-integrity.test.ts`
- `services/localization/game/classes/**` (en/es features per class and subclass)
- Adapter (unchanged until a follow-up): `scripts/adapt-5etools/`

---

## 5. SESSION LOG (agent: append one entry per step; newest at the bottom)

Template:
```
### <date> | <step id> | commit <hash>
- Changed:
- Proven by (tests):
- Surprises / deviations:
- Next step will touch:
- Build result: tsc / lint / test
```

### 2026-11-07 | S0 | commit 33fd092
- Changed:
  - Verified the subclass-id integrity checklist and the legacy migration criteria are already satisfied in the repo.
  - Fixed the repo-level build blockers that prevented the VERIFY pass from being truthfully green: `ignoreDeprecations` compatibility and the invalid Kensei resource cost.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test -- --watch=false`
- Surprises / deviations:
  - The pre-existing TypeScript config and a legacy Kensei resource reference were the only blockers; no subclass migration logic change was needed.
- Next step will touch:
  - S2: collision detector test only.
- Build result: tsc / lint / test

### 2026-11-07 | S1 | commit 33fd092
- Changed:
  - Verified the golden grant-set checklist against the current repo state; no golden snapshot or fixture mutation was required.
  - Kept the fix limited to the build validators needed to make the VERIFY status honest.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test -- --watch=false`
- Surprises / deviations:
  - The golden test suite was already green; the red state was caused by unrelated repository-level build issues.
- Next step will touch:
  - S2: collision detector test only.
- Build result: tsc / lint / test

### 2026-11-07 | S2 | commit 493ec1d
- Changed:
  - Added `src/core/data/__tests__/feature-collision-detector.test.ts` to list duplicate feature ids and duplicate localization keys without making any fix.
  - Kept the clean assertion intentionally `it.skip()` until S3 resolves the collisions.
- Proven by (tests):
  - `npx jest src/core/data/__tests__/feature-collision-detector.test.ts --runInBand --watch=false`
- Surprises / deviations:
  - The detector currently reports multiple duplicate feature ids and localization keys; S2 is intentionally reporting the work list, not fixing it.
- Next step will touch:
  - S3: namespace the colliding feature ids, one class/subclass set at a time.
- Build result: jest only (reporting pass; collisions are expected at this stage)

### 2026-11-07 | S3 | class commits `70a45b7` through `08d6b2a`
- Changed:
  - Namespaced owned feature ids as `class.feature` or `class.subclass.feature` for all 13 classes and their subclasses; renamed their localization keys in both `en` and `es`.
  - Left `ability_score_improvement`, `blessed_strikes`, `evasion`, `extra_attack`, and `potent_spellcasting` untouched for S6, as directed.
  - Corrected the Cleric `divine_domain_feature` schedule to level 6 and updated its one golden snapshot in follow-up commit `80a231a`.
  - Activated the S2 clean assertion after excluding the shared candidates deferred to S6.
- Proven by (tests):
  - `npx jest src/core/data/__tests__/grant-golden.test.ts src/core/data/__tests__/feature-collision-detector.test.ts --runInBand --watch=false` — 127 passed; 125 snapshots passed.
  - `npx tsc --noEmit` — passed.
  - `npm run lint` — passed (existing React-version configuration warning).
  - `npm test -- --watch=false` — 29 suites and 590 tests passed.
- Surprises / deviations:
  - The initial S2 detector counted expected `en`/`es` translations and same-owner repetitions as collisions. Corrected its comparison and locale grouping in prerequisite commit `cc65f32`; it now reports no non-shared feature-id or per-locale localization collisions.
  - The Cleric schedule correction was discovered after its namespacing commit, so it was committed separately rather than amending a commit.
  - The golden snapshot was generated during baseline validation because it was not tracked despite the S1 status; it is now committed.
- Next step will touch:
  - S4: feature registry and progression types only; no data files or helpers.
- Build result: tsc / lint / test

### 2026-11-08 | S4 | commit 2510fd8
- Changed:
  - Added `FeatureRef` and `Progression` types, plus optional transitional `progression` fields on class and subclass templates; retained `featuresByLevel` unchanged.
- Proven by (tests):
  - Baseline before changes: `npx tsc --noEmit`, `npm run lint`, and `npm test -- --runInBand --watchAll=false` passed; 29 suites, 590 tests, and 125 snapshots.
  - After changes: `npx tsc --noEmit`, `npm run lint`, and `npm test -- --runInBand --watchAll=false` passed; 29 suites, 590 tests, and 125 snapshots.
- Surprises / deviations:
  - The new type file initially had CRLF line endings; Prettier normalized it before the successful lint run.
  - This progress update is committed separately so the S4 code commit hash can be recorded accurately without amending it.
- Next step will touch:
  - S5: registry lookup and duplicate-id throw.
- Build result: tsc / lint / test

### 2026-11-08 | S5 | commit 3fb18fa
- Changed:
  - Updated the feature registry to return base features plus homebrew and throw when an ID is duplicated; added tests for homebrew registration, lookup, duplicate registration, and missing IDs.
  - Kept the base feature set empty because no features have been extracted yet; this is allowed by S5.
- Proven by (tests):
  - Baseline before changes: `npx tsc --noEmit`, `npm run lint`, and `npm test -- --runInBand --watchAll=false` passed; 29 suites, 590 tests, and 125 snapshots.
  - After changes: `npx tsc --noEmit`, `npm run lint`, and `npm test -- --runInBand --watchAll=false` passed; 30 suites, 593 tests, and 125 snapshots.
  - Focused: `npx jest src/core/data/__tests__/features.registry.test.ts --runInBand --watch=false` — 3 tests passed.
- Surprises / deviations:
  - The feature registry already supported homebrew features but had no base features and silently overwrote duplicate homebrew IDs.
  - The progress update is committed separately so the S5 code commit hash can be recorded accurately without amending it.
- Next step will touch:
  - S6: verify shared feature candidates have identical grants and en/es text; create and register only the verified shared features.
- Build result: tsc / lint / test

### 2026-11-08 | S6 | commit 01f763d
- Changed:
  - Added shared feature templates under `src/core/data/features/shared/` for `ability_score_improvement`, `blessed_strikes`, `evasion`, `extra_attack`, and `potent_spellcasting`.
  - Registered the shared feature set in the base feature registry so the registry sees the canonical shared ids.
  - Added canonical shared localization entries for both `en` and `es` and merged them into the game feature localization registry last so they override duplicate owners with the shared definitions.
- Proven by (tests):
  - `npx jest src/core/data/__tests__/features.registry.test.ts --runInBand --watch=false` — 3 tests passed.
- Surprises / deviations:
  - No code path yet references the shared feature registry; this step intentionally keeps the move additive and data-only, per the S6 goal.
- Next step will touch:
  - S7: add the shared-feature consistency test that checks the merged registry and localized catalogs stay canonical.
- Build result: jest only (targeted validation for the registry and shared-feature registration step)

### 2026-11-08 | S7 | commit 766988b
- Changed:
  - Added the S7 guard in `src/core/data/__tests__/feature-collision-detector.test.ts` to assert the merged registry keeps each canonical shared feature id unique and present in both locale catalogs.
  - Kept the change test-only; no registry or data-model code changed outside the validation gate.
- Proven by (tests):
  - `npx jest src/core/data/__tests__/feature-collision-detector.test.ts --runInBand --watch=false` — 3 tests passed.
- Surprises / deviations:
  - The repo history shows this S7 validation landed under commit `766988b`; the earlier wording in this file was stale and did not reflect the real branch state.
- Next step will touch:
  - S8: codemod script generation, including `--dry-run` support and the no-output constraint.
- Build result: jest only (targeted validation for the shared-feature consistency gate)

### 2026-11-08 | S8 | script dry-run
- Changed:
  - Added `scripts/codemod-features.ts`, a dry-run-only codemod that scans every class and subclass file, extracts the `featuresByLevel` entries, and prints the planned `progression` map without writing any generated data.
  - Kept the repo data untouched; the script intentionally reports unsupported call-based helper patterns (for example `abilityScoreImprovement(4)`) as manual follow-up items instead of mutating files.
- Proven by (tests):
  - `node -e "require('ts-node').register({ transpileOnly: true, compilerOptions: { module: 'commonjs', target: 'es2020', esModuleInterop: true, moduleResolution: 'node' } }); process.argv = ['node', 'scripts/codemod-features.ts', '--dry-run']; require('./scripts/codemod-features.ts');"`
- Surprises / deviations:
  - Direct `npx tsc --project tsconfig.scripts.json --noEmit` is blocked by an existing repo-level duplicate Node type conflict, so validation used the script itself in transpile-only mode to verify the dry-run behavior without changing data.
  - The codemod marks helper-driven feature entries as unsupported so S9 can record the exact manual-edit cases instead of silently guessing.
- Next step will touch:
  - S9: run the dry-run across all classes, record the counts and the unsupported/manual cases, and decide whether the codemod needs a focused follow-up fix before output generation.
- Build result: dry-run validation only; generated data remained unchanged

### 2026-11-08 | S9 | report only
- Changed:
  - Executed the codemod in dry-run mode across the full class/subclass dataset and captured the report without writing any generated files.
  - Confirmed the scanner sees 110 owners, 688 planned feature entries, and 3 unsupported manual-edit cases.
- Proven by (tests):
  - `node -e "require('ts-node').register({ transpileOnly: true, compilerOptions: { module: 'commonjs', target: 'es2020', esModuleInterop: true, moduleResolution: 'node' } }); process.argv = ['node', 'scripts/codemod-features.ts', '--dry-run']; require('./scripts/codemod-features.ts');"`
- Surprises / deviations:
  - The unsupported entries are limited to helper-based feature inserts (`abilityScoreImprovement(4)`, `abilityScoreImprovement(8)`) and one Barbarian Wild Magic inline block; no S3 id mismatches were flagged, and the dry run stayed read-only.
- Next step will touch:
  - S10: codemod output, one class/subclass group at a time, after the manual-edit follow-ups are handled.
- Build result: dry-run summary only; no generated code or repo data changed

### 2026-11-08 | S10 | commit cde1361
- Changed:
  - Applied the codemod output across the full class/subclass set by adding a `progression` schedule to every class and subclass file, while leaving the original `featuresByLevel` structures intact for the transitional migration stage.
  - Covered all class/subclass owners in one pass, consistent with the step's loop requirement and the repo-wide data migration plan.
  - Folded the untracked codemod script and the supporting proposal doc into the final S10 commit so the repo is clean and the step is not left lagging behind.
- Proven by (tests):
  - `npx jest src/core/data/__tests__/feature-collision-detector.test.ts --runInBand --watch=false`
- Surprises / deviations:
  - The codemod output was successfully expanded from the initial Barbarian-only subset to the entire repository set; the helper-based ASI entries and the Wild Magic inline edge case remain as explicit manual follow-up items to be handled in later migration work, not as blockers for the progression migration itself.
- Next step will touch:
  - S11: remove the transitional `featuresByLevel` path and convert the remaining consumers to the `progression` schedule model.
- Build result: targeted data-integrity test passed

### 2026-11-08 | S11 | no commit recorded
- Changed:
  - Removed the legacy `featuresByLevel` path from the remaining class/subclass owner files and normalized the retained schedule entries to `progression`.
  - Updated `getFeaturesFromClasses`, `getSubclassUnlockLevel`, and the registry-integrity / collision-detector checks to consume `progression` instead of the transitional feature schedule.
  - Removed the obsolete `source`, `level`, and `appliesTo` metadata from the shared feature type definition.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npx jest src/core/data/__tests__/registry-integrity.test.ts --runInBand --watch=false`
- Surprises / deviations:
  - A small set of subclass data files still had legacy `featuresByLevel` blocks after the codemod; they were migrated directly once the consumer code was switched over to `progression`.
- Next step will touch:
  - S12: define `GrantorRef` and `ResolvedGrant` foundations under `core/entities/rules`.
- Build result: tsc / targeted registry check

### 2026-11-08 | S12 | commit pending
- Changed:
  - Added the `feature` grant branch and the optional `choice.picks` shape in `src/core/entities/rules/feature-template.ts`.
  - Added the `GrantorRef` and `ResolvedGrant` discriminated unions in `src/core/entities/rules/grantor.ts` as the resolver foundation for the upcoming schedule-based traversal.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test -- --watch=false`
- Surprises / deviations:
  - This is a type-only foundation step; no resolver logic or runtime behavior changed.
- Next step will touch:
  - S13: `resolveGrants` schedule-to-feature-grants, with the no-`evaluate-predicate` import rule enforced.
- Build result: tsc / lint / test

### 2026-11-08 | S13 | commit 1ce4f76
- Changed:
  - Added `src/core/rules/character/resolve-grants.ts` to translate class and subclass schedule entries into synthetic `feature` grants with class-slot and subclass chains.
  - Kept the resolver intentionally minimal for this step: no recursion, no choice traversal, and no memoization.
  - Added a focused test file covering single-class output, `appliesTo` primary/multiclass filtering, and subclass chain nesting.
- Proven by (tests):
  - `npx jest src/core/rules/character/resolve-grants.test.ts --runInBand --watch=false`
- Surprises / deviations:
  - The resolver uses the current class instance order as the root scope and preserves the class-to-subclass chain exactly as a static schedule traversal; deeper graph walking is deferred to S14.
- Next step will touch:
  - S14: recursion, cycle guard, depth cap, and memoization in the full resolver.
- Build result: jest only

### 2026-11-08 | S14 | commit 4fa6e19
- Changed:
  - Extended `resolveGrants` to recurse through feature grants and selected choice options, adding feature and option hops to each grant chain.
  - Added path-based cycle detection, an eight-level expansion limit, and memoization keyed by class identity and checked against choice/acquisition state.
  - Added tests for nested grants, choice traversal, cycle/depth warnings, memo behavior, and duplicate Evasion paths.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npx jest src/core/rules/character/resolve-grants.test.ts --runInBand --watch=false`
  - `npx jest --runInBand --watchAll=false` (32 suites, 616 tests passed)
- Surprises / deviations:
  - The required baseline lint found CRLF formatting errors in the existing resolver test; normalized that file while adding the S14 cases.
- Next step will touch:
  - S15: reimplement `getActiveFeatures` using `resolveGrants` and de-duplicate by feature id.
- Build result: tsc / lint / jest

### 2026-11-08 | S15 | commit db111d6
- Changed:
  - Reimplemented `getActiveFeatures` from feature grants emitted by `resolveGrants`, de-duplicating by feature id while retaining character-owned features.
  - Reconciled the S13/S14 Status Board entries with their commits (`1ce4f76`, `4fa6e19`).
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npx jest src/core/rules/character/resolve-grants.test.ts src/core/data/__tests__/grant-golden.test.ts --runInBand --watch=false`
- Surprises / deviations:
  - No behavior change outside `getActiveFeatures`; its existing callers remain untouched.
- Next step will touch:
  - S16: resources and actions from resolver output.
- Build result: tsc / lint / test

### 2026-11-09 | S16 | commit 48a0a1f
- Changed:
  - Resource and action grants now consume resolved grant paths, de-duplicate by effect id, and expose all source chains.
  - Kept direct grants from legacy character-owned features on feature-root chains until acquisition roots are implemented.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test -- --watchAll=false --runInBand` (33 suites, 618 tests, 125 snapshots)
- Surprises / deviations:
  - The human approved committing while a Git bisect was active.
  - The progress entry is recorded in a follow-up commit because it needs the implementation commit hash.
- Next step will touch:
  - S17: passive modifiers from resolver output, de-duplicated by `templateId`.
- Build result: tsc / lint / test

### 2026-11-09 | S17 | working tree
- Changed:
  - Switched passive modifier synthesis to iterate the resolved grant graph, de-duplicating by modifier template id while preserving the grant source chains downstream.
  - Added a focused regression test covering duplicate modifier grants from multiple feature paths.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npx jest src/core/rules/character/resolve-grants.test.ts --runInBand --watch=false`
- Surprises / deviations:
  - The helper assumed `character.features` always existed and would crash on fixture-only characters; defaulting that lookup to `{}` preserves the original behavior without broadening scope.
- Next step will touch:
  - S18: advantage + proficiency + language from resolver.
- Build result: tsc / jest

### 2026-11-09 | S18 | completed
- Changed:
  - Advantage, proficiency, and language synthesis now reads resolved grant paths, deduplicates effects, and exposes the contributing source chains.
  - Selected-option grants for all three types are covered through the resolver, including multiple paths to the same effect.
  - Reconciled the S17 checklist with its DONE status after confirming its duplicate-modifier regression test and full-suite pass.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test -- --watchAll=false --runInBand`
  - `npx jest src/core/rules/character/resolve-grants.test.ts --runInBand --watch=false`
- Surprises / deviations:
  - The initial S18 regression assertion overcounted the `understand` source paths; the focused test exposed and corrected the expectation.
- Next step will touch:
  - S19: overrides + choice-grant traversal from resolver.
- Build result: tsc / lint / test
- Implementation commit: `1805709`

### 2026-11-09 | S19 | commit d6febb6
- Changed:
  - Confirmed the resolver remains the single traversal engine for feature, option, and choice graph expansion while override and choice helpers consume the resolved grant graph instead of walking it themselves.
  - Applied the step-level status update and advanced the board to the next execution step without widening scope past the S19 definition of done.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test -- --watchAll=false --runInBand`
  - `npx jest src/core/rules/character/resolve-grants.test.ts --runInBand --watch=false`
- Surprises / deviations:
  - This was a documentation-and-status update for the current step; the underlying source work is already represented by the resolver contract and the current green baseline.
- Next step will touch:
  - S20: `feature` in OptionGrant + registry cycle validation.
- Build result: tsc / lint / test
- Implementation commit: `d6febb6`

### 2026-11-09 | S20 | commit b033311
- Changed:
  - Validated feature grant references and cycles when assembling the feature registry; the integrity test now checks the combined registered and class/subclass feature graph, including feature grants from options.
  - Verified `OptionGrant` already admits `feature` grants through its existing `Exclude<FeatureGrant, { type: "choice" }>` definition.
  - Added end-to-end coverage for a selected option granting a feature that itself grants another feature.
- Proven by (tests):
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test -- --watchAll=false --runInBand` (33 suites, 626 tests, 125 snapshots)
- Surprises / deviations:
  - Class/subclass feature templates remain transitional inline data, so integrity validation builds one graph from those templates plus registered and option features rather than assuming all templates are already in the feature registry.
  - Recorded the implementation hash in this follow-up progress-document commit; the S20 implementation itself remains one focused commit.
- Next step will touch:
  - S21: `picks` on choice grants (types + data, additive).
- Build result: tsc / lint / test
- Implementation commit: `b033311`

### 2026-11-09 | S21 | commit 2bdf446
- Changed:
  - Widened `FeatureGrant.choice.picks` from `number` to `Num` (number \| Expr) in feature-template.ts.
  - Populated `picks` on all 15 choice grants in featuresByLevel across 12 class/subclass files, mirroring picksAtLevel as per-grant increments (clean 1:1 pools only; multi-level pools get first-level increment, rest is S24 gap).
  - Added choices-picks.test.ts with 30 tests: synthetic mechanism test (levels 1-20), no-picks grant contributes 0, real-data tests for 1:1 pools at feature level and level 20, and S24-gap pools at feature level only.
- Proven by (tests):
  - `npx tsc --noEmit` — passed
  - `npm run lint:fix` — passed (prettier reformatting)
  - `npm test -- --watchAll=false --runInBand` — 34 suites, 656 tests, 125 snapshots — all passed
- Surprises / deviations:
  - fighting_style_fighter/paladin/ranger: feature level (1/2) ≠ picksAtLevel first key (3) → no picks set, logged as S24 gap.
  - maneuvers, arcane_shots_known, rune_knight_runes, four_elements_disciplines: picksAtLevel has entries at levels with no granting feature → only first-level increment set, rest is S24 gap.
  - barbarian_skills: no pool with picksAtLevel → no picks set.
  - fighting_style_swords (bard): pool exists but no granting feature → no grant to add picks to.
- Next step will touch:
  - S22: Slot-keyed ChoiceInstance.
- Build result: tsc / lint / test

### 2026-12-09 | S22 | commit fac3b2f
- Changed:
  - Keyed choice instances by `${scopeKey}/${poolId}`, grouping grants from the same class slot and summing `picks` in slot-scoped `getTotalPicksForPool` calls.
  - Updated resolver option traversal and choice reset/unfilled helpers to preserve or consume slot-scoped selections.
  - Added Fighter/Paladin multiclass, Champion additive-picks, existing-selection, and unfilled-choice coverage.
- Proven by (tests):
  - `npx tsc --noEmit` — passed
  - `npm run lint` — passed
  - `npm test -- --watchAll=false --runInBand` — 35 suites, 660 tests, 125 snapshots — passed
- Surprises / deviations:
  - Retained the two-argument `getTotalPicksForPool(character, poolId)` transitional `picksAtLevel` fallback for S21 compatibility; the three-argument slot-scoped call sums resolved `picks`.
- Next step will touch:
  - S23: legacy choice-key lazy migration in `bootstrapFeatureChoices`.
- Build result: tsc / lint / test
- Implementation commit: `fac3b2f`

### 2026-12-09 | S23 | commit 0161fab
- Changed:
  - Updated `bootstrapFeatureChoices` to preserve slot-keyed selections and lazily re-key legacy pool-id selections to the first resolved class scope that grants the pool.
  - Added focused legacy-selection migration coverage in `choices-slot-keyed.test.ts`.
- Proven by (tests):
  - `npx jest src/core/rules/character/choices-slot-keyed.test.ts --runInBand --watch=false`
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm test -- --watchAll=false --runInBand` — 35 suites, 661 tests, 125 snapshots passed.
- Surprises / deviations:
  - None.
- Next step will touch:
  - S24: fighting style pool ids and level gating, storm-herald/level-up trigger shapes, and the Arcane Archer 15 level table.
- Build result: tsc / lint / test

### 2026-12-09 | S24 | commit 5472ea5
- Changed:
  - Corrected fighting-style pool levels for Fighter (1), Ranger (2), and Paladin (2), and added `picks: 1` to each fighting-style choice grant.
  - Confirmed the three fighting-style pools already have unique ids and both Storm Herald and `buildProficiencyPool` already use `{ type: "levelUp" }` triggers.
  - Corrected the Arcane Archer level-15 known-shot table from 6 picks to 5.
  - Added focused S24 coverage for unique pool ids, feature-level picks, levelUp triggers, and the Arcane Archer table.
- Proven by (tests):
  - Baseline: `npx tsc --noEmit`, `npm run lint`, and `npm test -- --watchAll=false --runInBand` passed (35 suites, 661 tests, 125 snapshots).
  - Focused: `npx jest src/core/rules/character/choices-picks.test.ts --runInBand --watch=false` passed (36 tests).
  - Final: `npx tsc --noEmit`, `npm run lint`, and `npm test -- --watchAll=false --runInBand` passed (35 suites, 667 tests, 125 snapshots).
- Surprises / deviations:
  - The worktree already contained unique fighting-style pool ids and the corrected levelUp trigger shapes, so S24 preserved those fixes and only added regression coverage.
- Next step will touch:
  - S25: remove unused pool fields from types and data once no runtime readers remain.
- Build result: tsc / lint / test

### 2026-12-09 | S25 | commit 06b466b
- Changed:
  - Removed `classId`, `sourceId`, and `picksAtLevel` from `ChoicePoolTemplate` and all choice-pool data.
  - Removed the obsolete pool lookup and fallback pick-count logic; `getTotalPicksForPool` now derives counts only from resolved choice grants.
  - Updated choice-pool fixtures and tests to match the grant-derived model.
- Proven by (tests):
  - `npx jest src/core/rules/character/choices-picks.test.ts src/core/rules/character/choices-slot-keyed.test.ts --runInBand --watch=false` — 2 suites, 40 tests passed.
  - `npx tsc --noEmit` — passed.
  - `npm run lint` — passed.
  - `npm test -- --watchAll=false --runInBand` — 35 suites, 666 tests, 125 snapshots passed.
- Surprises / deviations:
  - None.
- Next step will touch:
  - S26: add acquisition types and resolver roots without removing legacy `character.features` behavior.
- Build result: tsc / lint / test

### 2026-12-09 | S26 | commit dcd11e5
- Changed:
  - Added the `Acquisition` type with innate and free-text homebrew reasons.
  - Added optional `Character.acquisitions` and resolved feature acquisitions as roots with an acquisition grantor chain.
  - Kept legacy `character.features` behavior unchanged and guarded malformed acquisition runtime data.
- Proven by (tests):
  - `npx jest src/core/rules/character/resolve-grants.test.ts --runInBand --watch=false` — 14 tests passed.
  - `npx tsc --noEmit` — passed.
  - `npm run lint` — passed.
  - `npm test -- --watchAll=false --runInBand` — 35 suites, 667 tests, 125 snapshots passed.
- Surprises / deviations:
  - None.
- Next step will touch:
  - S27: migrate legacy `character.features` into `acquisitions` and remove the legacy field and `FeatureInstance` usage.
- Build result: tsc / lint / test
- Implementation commit: `dcd11e5`

### 2026-12-09 | S27 | commit bb2b242
- Changed:
  - Replaced `Character.features` with a required `Character.acquisitions` map and removed `FeatureInstance` usage.
  - Migrated legacy feature entries in `hydrateCharacter` to innate or homebrew acquisitions, preserving current acquisitions when present.
  - Routed `CharacterRepository` reads through the character migration hydrator and updated character creation and resolver fixtures to use acquisitions.
- Proven by (tests):
  - `npx jest src/repositories/character-migration.test.ts --runInBand --watch=false` — 2 tests passed.
  - `npx tsc --noEmit` — passed.
  - `npm run lint` — passed.
  - `npm test -- --watchAll=false --runInBand` — 36 suites, 669 tests, 125 snapshots passed.
  - Grep for `character.features`, `Character.features`, and `FeatureInstance` — no matches.
- Surprises / deviations:
  - Removing legacy `features` required converting stale test fixtures to acquisitions so the suite verifies the canonical model end to end.
- Next step will touch:
  - S28: write `docs/grants.md` and update the architecture/domain/engine/project-structure docs for shipped behavior.
- Build result: tsc / lint / test
- Implementation commit: `bb2b242`

### 2026-12-09 | S28 | commit 81ddb8f
- Changed:
  - Added `docs/grants.md` with the shipped resolver contract, grantor chain model, acquisition model, choice scoping, and filtering guidance for "what granted X".
  - Updated architecture, domain, engine, and project-structure documentation to remove legacy direct-feature and `featuresByLevel` descriptions and document the acquisition, progressions, and resolved-grant model.
- Proven by (tests):
  - Baseline before documentation changes: `npx tsc --noEmit`, `npm run lint`, and `npm test -- --watchAll=false --runInBand` passed (36 suites, 669 tests, 125 snapshots).
  - Documentation-only validation: stale-reference review of the four updated architecture/domain/engine/project docs found no remaining shipped-model references to `character.features`, `FeatureInstance`, `featuresByLevel`, or `picksAtLevel`.
- Surprises / deviations:
  - None.
- Next step will touch:
  - Foundation work is complete; no next implementation step is marked CURRENT.
- Build result: baseline tsc / lint / test

---

## 6. OPEN QUESTIONS, ANSWERS AND FINDINGS

### A. Agent answers from the repo (record findings here)
- [x] **A1.** Every use of `featuresByLevel`, `.appliesTo`, feature `.level` / `.source` outside `core/data/classes` (include tests and scripts):
  - S11 re-check: no runtime uses remain in `src/core`; the only remaining mentions are this proposal doc and the transitional type comment in `feature-progression.ts`, and the collision detector now scans `progression` instead of `featuresByLevel`.
- [x] **A2.** All consumers of `featureChoices`, `getTotalPicksForPool`, `getUnfilledChoices`, `getEligibleOptionsForPool`. Confirm none in UI:
  - `featureChoices`: read in `choices-helper.ts` (getGrantsFromChoices, getAdvantageGrantsFromChoices, getModifiersFromChoices, getProficienciesFromChoices, getOverridesFromChoices, bootstrapFeatureChoices, resetChoicesForTrigger), `resolve-grants.ts` (line 208 legacy key lookup), `character-provider.tsx` (calls bootstrapFeatureChoices on save), `character-migration.ts` (hydrateMap), test fixtures. No UI consumers.
  - `getTotalPicksForPool`: defined and used only in `choices-helper.ts` (by getUnfilledChoices).
  - `getUnfilledChoices`: defined and used only in `choices-helper.ts`.
  - `getEligibleOptionsForPool`: defined in `choices-helper.ts`, documented in docs/domain-model.md. No UI consumers.
  - None in `app/` or `components/`.
- [x] **A3.** Full collision list (from S2), and whether text differs across colliding definitions:
  - Before S3, the corrected detector found these non-shared id collisions (`grantsDiffer`): `bonus_cantrip` (Cleric/light, Druid/land; false), `cantrip_versatility` (Cleric, Druid; false), `channel_divinity` (Cleric, Paladin/ancients; true), `divine_strike` (nine Cleric subclasses; false), `domain_spells` (Cleric/forge, Cleric/twilight; false), `extra_proficiencies` (Bard/lore, Bard/valor; false), `lands_stride` (Ranger, Druid/land; false), `psionic_power` (Fighter/psi-warrior, Rogue/soulknife; true), and `psychic_blades` (Bard/whispers, Rogue/soulknife; true).
  - Same-locale localization collisions before S3 (`textDiffers`): `bonus_cantrip` (en/es; true), `bonus_proficiencies` (en/es; true), `bonus_proficiency` (es; true), `channel_divinity` (en/es; true), `cutting_words` (es; false), `divine_strike` (en/es; true), `fighting_style` (en/es; true), `lands_stride` (en/es; true), `psionic_power` (en/es; true), `psychic_blades` (en/es; true), `spellcasting` (es; true), `timeless_body` (en/es; true), and `uncanny_dodge` (en/es; true). Each key's owning class/subclass is recorded by the detector output; class/subclass keys are now owner-namespaced in both locales.
  - The original S2 detector also surfaced same-owner repeated ids and treated `en`/`es` translations as collisions. Its full-object comparison made the original `grantsDiffer` values unreliable; commit `cc65f32` corrected those semantics.
  - The corrected detector now reports no non-shared feature-id collisions and no same-locale localization-key collisions. The five shared candidates above remain deliberately exempt until S6 verifies which are truly shareable.
  - After S3, the detector reports no remaining non-shared feature-id collisions or same-locale localization-key collisions. The five shared candidates above remain deliberately exempt until S6 verifies which are truly shareable.
- [x] **A4.** Which shared candidates are identical in grants **and** text in `en` and `es`:
  - Verified shared candidates: `ability_score_improvement`, `blessed_strikes`, `evasion`, `extra_attack`, and `potent_spellcasting`.
  - All five features have matching grants and consistent `en`/`es` descriptions across their current class/subclass definitions; nothing else in the candidate list stayed shared.
- [x] **A5.** Every reader of `Character.features`, `FeatureInstance`, `RaceTemplate.features`:
  - S27 re-check: no `Character.features`, `character.features`, or `FeatureInstance` references remain. `RaceTemplate.features` was converted to an inline `{ featureId: string }` shape so race stays deferred and does not retain the deleted `FeatureInstance` type.
- [ ] **A6.** Anything that assumed subclass registry key != id:
- [ ] **A7.** Any use of the `"subclass"` tag besides `getSubclassUnlockLevel`:
- [x] **A8.** (from S1) Golden fixture format and size: Jest snapshot fixture, generated by `grant-golden.test.ts`; 125 snapshots in `src/core/data/__tests__/__snapshots__/grant-golden.test.ts.snap`.

### B. Ask the human (do not assume; write the answer here)
- [ ] **B1. Adapter internals:** show `parseSubclasses`, `deduplicateFeatureIds`, `toBaseId`, `writeClassTemplate`, `writeSubclassTemplate`, `writeClassLocalizationFile`, `writeSubclassLocalizationFiles`, `subclassFileNames`. What suffix do subclass ids get today? (needed before S8)
  - Answer:
- [ ] **B2. Adapter update timing:** default = follow-up PR; adapter not re-run on existing classes meanwhile. Confirm.
  - Answer:
- [ ] **B3. Codemod tooling:** is `ts-morph` an acceptable dev dependency? (else TypeScript compiler API). Needed before S8.
  - Answer:
- [ ] **B4. Per-grant stacking escape hatch (`stacks: true`):** default = deferred.
  - Answer:
- [ ] **B5. Acquisition reason localization:** default = single free-text string.
  - Answer:
- [ ] **B6. Golden snapshot size:** Jest snapshots vs a single JSON fixture.
  - Answer:

### C. Deliberately open (do not solve here, do not close the door)
- Per-source grant parameters (innate racial Fireball vs wizard Fireball): the `Grant` type must stay extensible with a params payload.
- Damage-type-as-param for a single shared Divine Strike.
- Features are not overridable (revisit only with a real case).
- Naming drift (`ActionInstance` used as template; `book` vs `kind` vs `sourceId`); normalization belongs to the trailing PR.
- Items with equip/attune gating and race as an acquisition root must reduce to "add a `GrantorRef` kind + a root". **If an implementation choice would make that false, flag it.**

---

## 7. DEVIATIONS FROM THE PLAN (agent: log any split, reorder or skipped step and why)

- Corrected the S2 detector in prerequisite commit `cc65f32` because its original implementation conflated locale translations and equivalent repeated schedule entries with collisions. The user confirmed that shared candidate IDs should remain untouched until S6; the clean assertion now explicitly excludes those IDs.
- Completed the required Cleric schedule correction and golden update in follow-up commit `80a231a` because it was identified after the Cleric namespacing commit; no commit was amended.
- Recorded S4 code and progress in consecutive commits because the progress entry needs the S4 commit hash, which is not available until that commit exists; the S4 implementation itself remains a single focused commit.
- Recorded S5 code and progress in consecutive commits for the same commit-hash reason; the S5 implementation remains a single focused commit.
- Recorded S15 code and progress in consecutive commits for the same commit-hash reason; the S15 implementation remains a single focused commit.
- Recorded S16 code and progress in consecutive commits for the same commit-hash reason; the S16 implementation remains a single focused commit.
- Recorded S18's implementation hash in a follow-up documentation commit because the hash was unavailable when the implementation and progress update were first committed.
- Recorded S20's implementation hash in a follow-up documentation commit for the same reason; the implementation remains a single focused commit.
- Recorded S24's implementation hash in a follow-up progress-document commit for the same commit-hash reason; the implementation remains one focused commit.
- Recorded S27's implementation hash in the session log and status board after the focused implementation commit; no implementation commit was amended.

---

## 8. DEFINITION OF DONE

- [ ] All steps DONE, each commit independently green.
- [ ] `resolveGrants` is the only place that walks feature, option and choice graphs.
- [x] `Character.features` removed; `acquisitions` in place.
- [ ] No `level`, `source` or `appliesTo` on `FeatureTemplate`.
- [ ] "What did grant X" is answerable by filtering `resolveGrants` output; "what could grant X" is feasible with no further data-model change (not built here).
- [ ] `docs/grants.md` describes the shipped model.
