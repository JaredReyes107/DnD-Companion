# Phase 1: Engine vocabulary and override coverage

Branch: `feat/phase1-engine-vocabulary`
Goal: know what can be modeled, fix known engine bugs, make overrides work at every level, decide primitives BEFORE mass data authoring.
Out of scope: UI, new class data, homebrew CRUD.

---

## 0. Rules for the agent (read every session)

1. Start of session: read this file, compare the board with `git log --oneline -15`, run tsc + lint + tests. If any is red or cannot run, make NO edits and report.
2. Execute ONLY the row marked CURRENT. One row per response. Then stop.
3. If CURRENT is tagged **[M]** (manual), do NOT do it. Print the question(s) from its section and stop.
4. A row is DONE only when: tsc, lint, tests and the golden test pass; the commit exists; its hash is in the Session Log; `git status` is clean. Never end a response with uncommitted changes.
5. Max 25 changed files per commit. If more, split and add board rows (e.g. `1.4a-i`, `1.4a-ii`).
6. Test-first for bug fixes: show the failing test, then fix.
7. Do not widen scope. Anything noticed outside the row goes to section 6 (Deviations/Findings), not into the diff.
8. Never edit `rules.generated.ts` by hand. Never change the golden snapshot unless the row says so (then list the exact diff in the commit message).
9. Commit message format: `type(scope): subject` + body listing the row id. Commit command is part of the row: `git add <paths> && git commit -m "..."`.
10. After committing: update the board (row DONE, next row CURRENT), add a Session Log line, commit that file change in the SAME commit (amend before recording the hash, or include it from the start).
11. **CURRENT selection:** CURRENT is the first row, in board order, whose status is TODO and whose every dependency is DONE. Never skip a row whose dependencies are unmet. If the first eligible row is tagged **[M]**, it is CURRENT and the agent stops.
12. **Unblocking:** whenever a row is finished, re-evaluate every BLOCKED row. Change a BLOCKED row to TODO when its blocker is DONE.
13. **Dependencies are explicit:** every non-DONE row must list its dependencies by row id (for example, `blocked on: 1.6-P-resource-gated-passive-impl`). Do not use prose dependency descriptions.
14. **Single CURRENT:** the board must contain exactly one CURRENT row at all times. If more than one row qualifies, report the conflict and stop.
15. **Phase 1 exit criteria:** close Phase 1 with exactly these primitive decisions: accumulating resources, unbounded uses, variable-cost parameter scope, defenses and status timing triggers, HP effects, and movement/senses. Implement each with integrity tests and keep the inventory consistent without double-counted hits. Newly discovered gaps go in section 7; do not open new Phase 1 design rows.

Legend: **[A]** automatable, **[A+R]** agent does it, human reviews diff, **[M]** human decision/authoring.

If lint fails, use the command 'npm run lint:fix' to fix the formatting errors.

---

## 1. Status board

| Row | Tag | Title | Status | Dependencies |
|---|---|---|---|---|
| 1.1a | A | Gap collector script | DONE | - |
| 1.1b | A+R | Classify gaps | DONE | - |
| 1.1c | M | Scope each cluster (model / descriptive / defer) | DONE | - |
| 1.2a | A | Enforce `requires` in `isActionAvailable` | DONE | - |
| 1.2b | A+R | Resource-gated passives (inject `resolveResource`) | DONE | - |
| 1.2c | M | Confirm half-caster rule | DONE | - |
| 1.2c-impl | A | Half-caster slots for single-class | DONE | - |
| 1.2d | A | Expertise / Fire Rune shared `effectId` | DONE | - |
| 1.2e | A+R | Hit dice recovery on long rest | DONE | - |
| 1.3a | A | Override coverage matrix test + generated doc | DONE | - |
| 1.3b | M | Review matrix, mark desired levels | DONE | - |
| 1.4a | A | Modifiers read resolved templates | DONE | - |
| 1.4b | A | Statuses read resolved templates | DONE | - |
| 1.4c | A+R | Memoize `buildOverrideContext` | DONE | - |
| 1.5a | M | Decision: how features get description overrides | DONE | - |
| 1.5b | A | `feature` kind (describe-only) + registration validation | DONE | - |
| 1.5c | A | `resolveDescription` composition | DONE | - |
| 1.5d | A | Description override tests (order, locales, empty) | DONE | - |
| 1.6a | A | `modeling` field on FeatureTemplate + listing test | DONE | - |
| 1.6-P-resource-gated-passive-design | M | Formalize resource-gated passive design | DONE | - |
| 1.6-fix-rune-passives | A | Correct Rune Knight passive charge conditions | DONE | - |
| 1.6-gap-inventory-recount | A | Scope gap collector and recount inventory | DONE | - |
| 1.6-gap-inventory-hit-list | A+R | Record source evidence and apply classification rules | DONE | 1.6-gap-inventory-recount |
| 1.6-P-resource-gated-passive-re-triage | A+R | Re-triage resource-gated gap cluster | DONE | - |
| 1.6-P-status-bound-effect-re-triage | A+R | Re-triage status-bound gap cluster | DONE | 1.6-gap-inventory-hit-list |
| 1.6-P-hp-effect-design | M | Design healing/temp HP effect primitive | DONE | 1.6-gap-inventory-hit-list, 1.6-P-status-bound-effect-re-triage |
| 1.6-P-movement-senses-design | M | Design movement modes and senses primitives | DONE | 1.6-gap-inventory-hit-list |
| 1.6-P-hp-effect-impl | A | Implement healing/temp HP action effects | DONE | 1.6-P-hp-effect-design |
| 1.6-P-hp-effect-data | A | Migrate Wholeness of Body | DONE | 1.6-P-hp-effect-impl |
| 1.6-P-hp-effect-integrity | A | Validate healing/temp HP effects | DONE | 1.6-P-hp-effect-data |
| 1.6-P-movement-senses-impl | A | Implement movement and senses stats | DONE | 1.6-P-movement-senses-design |
| 1.6-P-movement-senses-data | A | Migrate Eagle flight and Stone Rune darkvision | DONE | 1.6-P-movement-senses-impl |
| 1.6-P-movement-senses-integrity | A | Validate movement and senses references | DONE | 1.6-P-movement-senses-data |
| 1.6-fix-action-requires | A | Enforce action requires predicates | DONE | - |
| 1.6-data-option-prerequisites | A+R | Author option prerequisite requirements | DONE | - |
| 1.6-data-ranger-primaryabilities | A | Populate Ranger primary abilities | DONE | - |
| 1.6-P-resource-gated-passive-impl | A | Require resource resolvers for passive conditions | DONE | 1.6-fix-rune-passives, 1.6-gap-inventory-recount, 1.6-P-resource-gated-passive-re-triage |
| 1.6-P-accumulating-resources-design | M | Decide accumulating resource representation | DONE | 1.6-P-resource-gated-passive-impl |
| 1.6-P-accumulating-resources-impl | A | Implement accumulating resource representation | DONE | 1.6-P-accumulating-resources-design |
| 1.6-P-resource-gated-passive-data | A | Migrate resource-gated passive example | DONE | 1.6-P-accumulating-resources-impl |
| 1.6-P-resource-gated-passive-integrity | A | Validate resource-gated passive references | DONE | 1.6-P-resource-gated-passive-data |
| 1.6-P-status-bound-effect-design | M | Design status-bound effect primitive | DONE | 1.6-P-status-bound-effect-re-triage |
| 1.6-P-status-bound-effect-impl | A | Implement status-bound effect primitive | DONE | 1.6-P-status-bound-effect-design |
| 1.6-P-status-bound-effect-data | A | Migrate Rage resistance defense | DONE | 1.6-P-status-bound-effect-impl, 1.6-fix-action-requires |
| 1.6-P-status-bound-effect-integrity | A | Validate status-bound effect references | DONE | 1.6-P-status-bound-effect-data |
| 1.6-P-status-timing-triggers-impl | A | Implement status timing triggers | DONE | 1.6-P-status-bound-effect-design |
| 1.6-P-variable-cost-re-triage | A+R | Re-triage variable-cost hits | DONE | - |
| 1.6-P-variable-cost-design | M | Design variable-cost primitive | DONE | 1.6-P-variable-cost-re-triage |
| 1.6-P-variable-cost-impl | A | Implement variable-cost primitive | DONE | 1.6-P-variable-cost-design |
| 1.6-P-variable-cost-data | A | Migrate variable-cost example | DONE | 1.6-P-variable-cost-impl |
| 1.6-P-variable-cost-integrity | A | Validate variable-cost references | DONE | 1.6-P-variable-cost-data |
| 1.6-data-variable-cost-migrate | A+R | Migrate costOptions-expressible variable costs | DONE | 1.6-P-variable-cost-design, 1.6-P-variable-cost-re-triage |
| 1.6-data-fallback-payers | A+R | Migrate fallback payer cluster to costOptions | DONE | 1.6-P-variable-cost-design, 1.6-P-variable-cost-re-triage |
| 1.6-P-unlimited-uses-re-triage | A+R | Re-triage unlimited-uses gap cluster | DONE | none |
| 1.6-P-unlimited-uses-design | M | Design Rage level-20 unlimited-use representation | DONE | 1.6-P-unlimited-uses-re-triage |
| 1.6-P-unlimited-uses-impl | A | Implement Rage level-20 unlimited-use representation | DONE | 1.6-P-unlimited-uses-design |
| 1.6-P-unlimited-uses-data | A | Migrate Rage level-20 example | DONE | 1.6-P-unlimited-uses-impl |
| 1.6-P-unlimited-uses-integrity | A | Validate unlimited-use references | DONE | 1.6-P-unlimited-uses-data |
| 1.7 | A+R | Docs + exit gate | DONE | 1.6-P-resource-gated-passive-integrity, 1.6-P-status-bound-effect-integrity, 1.6-P-status-timing-triggers-impl, 1.6-P-variable-cost-integrity, 1.6-P-unlimited-uses-integrity, 1.6-P-hp-effect-integrity, 1.6-P-movement-senses-integrity, 1.6-fix-action-requires |

Primitive rows template (add after 1.1c), per primitive `P`:
`1.6-P-design` [M], `1.6-P-impl` [A], `1.6-P-data` [A], `1.6-P-integrity` [A].

---

## 2. Step details and prompts

Standard header for every prompt:
> Read `docs/proposals/phase1-progress.md`, follow section 0, execute ONLY the CURRENT row, update the file, commit, record the hash, confirm `git status` is clean, and stop. If tsc, lint, tests or golden cannot run, make no edits.

### 1.1a Gap collector [A]
- Create `scripts/gap-inventory.ts` (read-only). Greps `TODO`, `not modeled`, `deferred`, `gap`, `Unmodeled` in `src/core/data/**`.
- Output `docs/proposals/gap-inventory.raw.md`: one line per hit: `file | owner id | text`. Sorted, deterministic.
- Add npm script `gaps`.
- Checklist: [ ] script runs [ ] output deterministic (run twice, no diff) [ ] committed.
Prompt: *Write the script only. Do not classify. Do not change data files.*

### 1.1b Classify [A+R]
- Create `docs/proposals/gap-inventory.md`. Every raw hit in exactly one category: self-vs-other actor; resource-gated passive; status-bound effect; variable cost; equipment dependency; summon/companion; roll-affecting rider; missing trigger; unlimited uses; spell integration; other. New categories go under "Proposed" only.
- Each cluster: count + 3 example ids + one-line description of the missing primitive.
- Checklist: [ ] sum of cluster counts == raw hit count.
Prompt: *No code changes. Docs only.*

### 1.1c Scope [M] (human)
Per cluster decide: **model** / **descriptive-only** / **defer**. Suggested: roll-affecting riders, summons, equipment gates = descriptive-only until the items phase. Record in the file; then the agent adds 1.6-P rows for each "model" cluster.

### 1.2a `requires` enforcement [A]
- `isActionAvailable` evaluates `action.requires` via `isSatisfied(p, { character, resolveResource }, policy)`.
- Policy (decide default, log it): target-dependent unknown => **open** (never block the player). Status/resource predicates are known and block.
- Tests (first, failing): `rage` while raging unavailable; `frenzy_attack` without `frenzied` unavailable; `storm_rune_foresight` without `storm_rune_active` unavailable; target-dependent requirement stays available.
- Checklist: [ ] tests fail before [ ] pass after [ ] no UI change.

### 1.2b Resource-gated passives [A+R]
- Constraint: stat/advantage resolution must read resource `current`/`max` WITHOUT re-entering the stat resolver. Use `createResourceContext` (has cycle guard). Do not make stat resolution depend on `stat` leaves.
- Inject `resolveResource` into `buildEvaluationContext` (or the callers that build contexts for condition checks).
- Tests: Cloud Rune advantage and Fire Rune bonus are off at 0 charges, on at >=1.
- Review focus: no infinite recursion, no perf regression on `resolveAllStats`.

### 1.2c Half-caster rule [M]
Confirm: single spellcasting class, half caster uses `ceil(level/2)` except level 1 => 0 (RAW class tables: ranger/paladin 2 => 1 caster level? verify against slot tables). Multiclass keeps floor; Artificer `roundUp` stays. Existing tests assert multiclass numbers; single-class expectations change deliberately. Human supplies the final table.

### 1.2c-impl [A]
- Implement the confirmed rule in `getTotalCasterLevel`. Update `spell-slots.test.ts` with the single-class cases; list every changed expectation in the commit message.

### 1.2d Expertise vs Fire Rune [A]
- Shared `effectId` (e.g. `tool_pb_doubling`) on generated expertise templates and `fire_rune_tool_pb`.
- Test: expertise + Fire Rune on a proficient tool = +PB total, not +2PB. Expertise alone unchanged.

### 1.2e Hit dice on long rest [A+R]
- `takeLongRest` recovers `max(1, floor(totalHitDice/2))`, spending recovery from the largest die first. Rules live in a named constant/function (`LONG_REST_HIT_DICE_RECOVERY`), not hardcoded in a branch, so it can become a rest-rule override later.
- Tests: single class, multiclass mixed dice, already full.

### 1.3a Coverage matrix [A]
- Test that builds a matrix from `PATCHABLE_FIELDS`, `ADJUSTABLE_FIELDS`, structural ops x a hand-maintained `CONSUMERS` map (kind -> functions that call `resolveTemplateWith`). Fails if a patchable field has no registered consumer.
- Generates `docs/overrides-coverage.md`.

### 1.3b Review [M] (human)
Mark each level you want overridable: feature description, action effects, action duration, resource max/recharge/rank, cost lines/params, modifier value, status grants. Unmarked => gap row here.

### 1.4a Modifiers consumer [A]
- `instantiateModifier`/`refreshModifierInstance` read resolved templates. Build the `OverrideContext` once per resolve pass, pass it down. List any changed public signature.
- Test: override changes `barbarian_fast_movement.value` and final speed reflects it.

### 1.4b Statuses consumer [A]
- Status grants/`limitStat`/`bindsSourceEffects` read resolved templates. Test with `concentrating` limit.

### 1.4c Memoize override context [A+R]
- Cache `buildOverrideContext` per character identity (same key strategy as `resolveGrants`). Test: same ref twice => one computation; changed features => recomputed.
- Review focus: stale cache when `character.features`/`featureChoices` change by reference.

### 1.5a Feature description decision [M]
Decision: support both description-only feature overrides and mechanic-changing overrides. Add
`"feature"` as a **describe-only** override kind (grants untouched; avoids circularity), while
actions and resources continue to support description patches alongside their mechanic fields.
Descriptions supplied by overrides use the `"overrides"` localization namespace.

### 1.5b `feature` kind [A]
- `TemplateKind` += `"feature"`, `PATCHABLE_FIELDS.feature = []`. Registration rejects any op other than `describe` for this kind.

### 1.5c `resolveDescription` [A]
- `resolveDescription(category, id, locale, ctx)`: base localized text + append/prepend/replace patches. Omitted `text` uses the override's own localized description (new `overrides` namespace).

### 1.5d Tests [A]
- Order by priority, multi-locale, locale fallback, empty base, multiple overrides, replace then append.

### 1.6a `modeling` field [A]
- Optional `modeling?: "full" | "partial" | "descriptive"` on `FeatureTemplate`. Test lists features marked partial/descriptive. No data changes (authoring is Phase 4).

### 1.6-P resource-gated passive design [M] — decided
A resource-gated passive uses the existing optional `condition?: Predicate` on
`ModifierTemplate` and `AdvantageTemplate`, authored with `P.resourceAtLeast(id, n)` or
`compare` over `E.resource(...)`; no new primitive is needed. Types remain in `entities/`,
evaluation remains in `rules/predicate`, and conditions are authored in data. Stat and
advantage condition evaluation contexts must require `resolveResource` at the type level.
This formalizes the existing mechanism and replaces descriptive-only handling of
charge-dependent bonuses: no feature-id checks or stored toggles. Migrate
`tokens_of_the_departed` (rogue/phantom), granting advantage on `savingThrow.CON` when
`P.resourceAtLeast("soul_trinkets", 1)`; verify the exact RAW wording before migration.
Death-save advantage remains descriptive until a check node exists.

### 1.6-fix-rune-passives [A]
- Remove `charged(...)` conditions from `cloud_rune_passive`, `frost_rune_passive`,
  `stone_rune_passive`, `storm_rune_passive`, and `fire_rune_tool_pb`.
- Rune passives remain active whenever the option is selected, including at 0 charges.
  Equipment gating is deferred to the items phase; add a TODO.
- Replace 1.2b tests that assert "off at 0 charges"; test condition gating with a homebrew
  fixture template instead of base Rune Knight data.
- List every changed test in the commit message.

### 1.6-gap-inventory-recount [A]
- Rerun the collector and retain its raw output (711 lines, including the test hit). Derive
  the curated non-test hit list separately. Historical aggregate cluster counts are
  superseded by the hit list.

### 1.6-gap-inventory-hit-list [A+R]
- Exclude test hits and merge consecutive `//` comment lines, anchoring each merged hit at
  the first line. The curated inventory contains 634 merged non-test hits.
- Record observed facts (`id`, `file`, `line`, merged `rawText`, and the collector `source`
  pattern) before applying classification.
- Apply the ordered rules in `docs/proposals/gap-classification-rules.md`; first match wins.
  Store its cluster and `ruleId`; unmatched hits remain `cluster: "unclassified"` and
  `ruleId: null`, with a `manualTag: "deferred"`. Keep merged comments distinct by
  `file:first-line`.

### 1.6-P-resource-gated-passive-re-triage [A+R]
- Re-triaged the merged hit list: 0 resource-value-gated passives, 22 fallback payers, and 8
  recharge variants. Retain the scope distinction: `costOptions` fallback payers are not
  passives, and recharge variants belong under Missing trigger.
- Current counts and rule assignments are in `gap-inventory-hits.json` and
  `gap-inventory.md`; historical totals are superseded.

### 1.6-P-status-bound-effect-re-triage [A+R]
- Re-triaged the 125 current `Status-bound effect` hits before design, accounting for overlap
  with Roll-affecting and Equipment. The mutually exclusive sub-buckets, counts, and every
  hit ID with its `file:line` are recorded in `gap-inventory.md`:
  (a) statuses and conditions already supported; (b) damage resistance or immunity;
  (c) condition immunity; (d) marks or targets; (e) new expiry triggers; (f) other.
- Each merged hit is assigned once and identified by the `file` and first `line` in
  `gap-inventory-hits.json`.

### 1.6-P-status-bound-effect-design [M] — decided
- Add a `defense` grant `{ type: "defense"; id }` referencing a `DefenseTemplate` with
  `id`, `kind` (`resistance`, `immunity`, `vulnerability`, or `conditionImmunity`),
  optional `damageTypes`, `statusIds`, and `condition?: Predicate`. Permit this grant in
  `FeatureGrant`, `OptionGrant`, and `StatusGrant`.
- `resolveDefenses(character)` reports informational per-damage-type effectiveness using
  the 5e combination rules: same-kind defenses do not stack, resistance and vulnerability
  cancel, and immunity wins. Reuse `DamageType` and `EffectivenessType` from
  `entities/rules/damage-types.ts`; correct the `Inmune` spelling and migrate its usages.
  Do not automate damage calculation or block conditions; the DM remains authoritative.
- Add `statusStart` and `statusEnd` `TimingTrigger` variants carrying `statusId`. Fire them
  in `applyTimingTriggers` when `applyStatus` adds the status and when
  `removeStatusInstance` removes it; make `findRule` match by `statusId`. Use this for
  `fanatical_focus` ("once per rage").
- The existing status, condition, `endEffects`, `dependsOn`, `bindsSourceEffects`, and
  status-grant mechanisms remain the solution for already expressible cases; do not add a
  general status-bound effect primitive.
- Sub-bucket dispositions: (a) remains on existing status/condition support; (b) and (c)
  use defense grants; (d) is `deferred-encounter-phase`; in (e), only actual status start/end
  cases use the new triggers and the rest are `phase2-backlog` unless already expressible;
  in (f), use `data-only` when existing mechanisms suffice and otherwise
  `phase2-backlog`. Do not add a primitive row for those residual hits.
- The data example is rage granting bludgeoning, piercing, and slashing resistance through
  a defense grant on the `raging` status. Integrity checks must ensure defense IDs resolve,
  damage types are valid, status IDs exist, and condition predicates reference known
  resources.
- `barbarian.relentless_rage` is outside these status-bound buckets and remains a Phase 2
  backlog item: an accumulating held count can represent DC increases and reset on rest, but
  incrementing only after a successful save needs a check-result trigger not included here.
- This design adds the separate `1.6-fix-action-requires` bug-fix row with no dependencies.
  `isActionAvailable` must evaluate `action.requires` through `isSatisfied` using the
  character and closed policy, with raging-gated action tests. Complete it before data rows
  that rely on `requires`.

### 1.6-P-hp-effect-design [M]
- Add `ActionEffect` variants `{ type: "heal"; amount: Num }` and
  `{ type: "gainTempHp"; amount: Num }`, both extending `EffectBase` and therefore
  accepting an optional key. They affect the owner only; author only self-only actions in
  this phase. Targeting another creature (including Lay on Hands, Preserve Life, and
  Inspiring Smite) is deferred to the UI phase; keep heals on others as unmodeled reminders.
- Model only deterministic `Num` amounts. Rolled amounts (including spell dice, hit dice,
  and 2d8 + level) remain manual through existing HP controls; the engine does not roll.
- Healing clamps to max HP, never blocks execution, and reuses `receiveHealing`, including
  its death-save reset when healing applies at 0 HP. `gainTempHp` uses the maximum of
  current temp HP and the new amount; temp HP do not stack. Rename the manual setter to
  `setTempHp` and retain it for the manual modal.
- Add `E.hp(field)` and resolve its maximum-HP field from resolved max HP, not stored
  `currentMaximumHP`; verify the max-HP resolution path and wire the leaf to its result.
- Migrate only `wholeness_of_body` as the example. Do not migrate `unearthly_recovery`
  until `requires` is enforced.
- Follow-up rows cover implementation/tests (clamp, max-not-stack, 0-HP reset), the
  Wholeness of Body data migration, and finite-number / other-target integrity checks.

### 1.6-P-movement-senses-design [M] — decided
- Add `StatModel` variants `{ type: "movement"; mode: string }` and
  `{ type: "sense"; sense: string }`; values are feet and default to 0. Walking remains the
  derived `speed` stat. Existing FLOOR, ADDITIVE, and SET modifier types cover fixed floors,
  additions, and values equal to walking speed.
- Resolve stat dependencies in tiers: tier 0 abilities and proficiency bonus, tier 1 walking
  speed, tier 2 other movement modes and senses, tier 3 all remaining stats. A `stat` leaf
  may reference only an earlier tier; same-tier and later-tier references evaluate unknown,
  as they do today. Document and enforce these tiers in the resolver.
- Movement mode and sense IDs are open string registries with localization so homebrew can
  add values. Include the variants in `serializeStatModel`, `matchesStatTarget` (exact match
  is sufficient), and the stat resolver's model list. Status speed-zero caps must target
  each movement mode; data adds one zero-speed grant per mode.
- Migrate `attunement_eagle` with fly speed equal to walking speed while raging, and
  `stone_rune` with 120-foot darkvision using FLOOR.
- Tag jump distance, travel pace, hover, and special senses without range as
  `descriptive-only`. Defer ability-score maximum increases (such as Primal Champion 24) to
  Phase 2; retain the existing clamp-in-formula workaround.

### 1.6-data-option-prerequisites [A+R]
- Author the nine `Option prerequisite` records using existing `requires` support. No engine
  change or prerequisite design is in scope.

### 1.6-data-ranger-primaryabilities [A]
- Populate the missing Ranger `primaryAbilities` data from the existing class conventions.

### 1.6-P-variable-cost-re-triage [A+R]
- Re-triaged all current `Variable cost` hits using `gap-inventory-hits.json`; the current
  rule output is 20 hits. Recompute from the hit list rather than treating 20 as a target.
- **(a) Expressible today with `costOptions` (data only; 2 hits):**
  - `experimental_elixir_create` (`src/core/data/actions/by-subclass/artificer/alchemist-actions.ts:32`) — any spell slot can be selected as the payer; the selected level does not feed the effect.
  - `steel_defender_revive` (`src/core/data/actions/by-subclass/artificer/battle-smith-actions.ts:25`) — any spell slot can be selected as the payer; the selected level does not feed the effect.
- **(b) Needs the paid parameter to feed effects (14 hits):**
  - `invocation_eldritch_smite` (`src/core/data/actions/by-class/eldritch-invocations-actions.ts:347`) — the chosen slot level scales the smite effect.
  - `arcane_recovery` (`src/core/data/actions/by-class/wizard-actions.ts:52`) — the chosen conversion amount must feed the slot-recovery effect.
  - `balm_of_the_summer_court` (`src/core/data/actions/by-subclass/druid/dreams-actions.ts:10`) — the chosen number of dice determines the healing effect.
  - `combat_wild_shape_heal` (`src/core/data/actions/by-subclass/druid/moon-actions.ts:23`) — the chosen slot level scales healing.
  - `combat_wild_shape_heal` (`src/core/data/actions/by-subclass/druid/moon-actions.ts:24`) — the chosen slot must be passed to the payment effect.
  - `elemental_attunement` (`src/core/data/actions/by-subclass/monk/four-elements-actions.ts:13`) — chosen ki expenditure/upcast amount must feed the effect.
  - `water_whip` (`src/core/data/actions/by-subclass/monk/four-elements-actions.ts:235`) — chosen ki expenditure scales damage.
  - `sharpen_the_blade` (`src/core/data/actions/by-subclass/monk/kensei-actions.ts:38`) — chosen ki expenditure scales the weapon bonus.
  - `searing_arc_strike` (`src/core/data/actions/by-subclass/monk/sun-soul-actions.ts:27`) — chosen ki expenditure scales the upcast effect.
  - `searing_sunburst` (`src/core/data/actions/by-subclass/monk/sun-soul-actions.ts:35`) — chosen ki expenditure scales the upcast effect.
  - `revelation_in_flesh` (`src/core/data/actions/by-subclass/sorcerer/aberrant-mind-actions.ts:25`) — chosen sorcery-point amount controls the effect.
  - `bastion_of_law` (`src/core/data/actions/by-subclass/sorcerer/clockwork-soul-actions.ts:28`) — chosen sorcery-point amount controls damage reduction.
  - `healing_light` (`src/core/data/actions/by-subclass/warlock/celestial-actions.ts:14`) — chosen resource amount controls healing.
  - `song_of_defense` (`src/core/data/actions/by-subclass/wizard/bladesinging-actions.ts:30`) — chosen slot level controls damage reduction.
- **(c) Needs spell-level or target information not available yet (4 hits):**
  - `metamagic_twinned_spell` (`src/core/data/actions/by-class/sorcerer-metamagic-actions.ts:86`) — the action needs the cast spell's level to price the cost.
  - `metamagic_twinned_spell` (`src/core/data/rules/options/sorcerer-options.ts:53`) — the option data needs the cast spell's level to price the cost.
  - `metamagic_twinned_spell` (`src/core/data/rules/options/sorcerer-options.ts:54`) — the option data's second cost note also depends on the cast spell's level.
  - `psionic_sorcery` (`src/core/data/actions/by-subclass/sorcerer/aberrant-mind-actions.ts:17`) — the cost equals the cast spell's level, which is not supplied to the action.
- The hit occurrences are distinct by `file` and `line`; repeated IDs above are intentional.

### 1.6-P-variable-cost-design [M] — decided
- Keep group (a), the two costOptions-expressible hits, as data migration. Move group (c),
  which needs spell-level or target information, to Spell integration; add no primitive for
  it.
- The group (b) primitive makes `PaymentChoice.params` available while evaluating action
  effects. Inject `resolveParam` into the `ExprContext` for `Num` fields in
  `modifyResource.amount`, `applyStatus.durationRounds`, `heal.amount`, and
  `gainTempHp.amount`. Parameters are scoped to the selected cost option. Phase 1 has no
  separate cost-free action-level inputs; backlog any such need.
- `balm_of_the_summer_court` is the example: a `dice` range parameter has minimum 1 and
  maximum `min(current resource, half druid level)`, a spend line consumes the pool, and
  `gainTempHp.amount` is `E.param("dice")`. Healing stays manual because it is rolled.
- Integrity must ensure an effect referencing `E.param(id)` is reachable only from actions
  whose every cost option declares that parameter.
- Follow-up rows implement the parameter scope, migrate Balm only, and retain the existing
  variable-cost integrity row. Separate data rows mechanically migrate group (a) and the
  fallback payer cluster.

### 1.6-P-resource-gated-passive-impl [A]
- Require `resolveResource` in stat and advantage condition evaluation contexts so omission
  is a compile error.
- Add focused on/off tests. No data migration.

### 1.6-P-accumulating-resources-design [M] — decided
An accumulating resource is represented by `ResourceTemplate.mode?: "depleting" |
"accumulating"` (default `"depleting"`) and `initial?: Num` (accumulating only, default
`0`). `ResourceInstance` gains optional `held?: number`; `spent` is ignored for accumulating
resources. Its current value is `min(held ?? initial, max)`, preserving the held count when
max rises and clamping reads when max falls. Types belong in `entities/`; `resourceCurrent`
and `setResourceCurrent` branch on mode in `rules/character/resource-max` and
`resource-spend`. Recharge rules apply `delta` / `reset` / `full` to `held`, and
`applyResourceDelta` continues to support costs and gains through `setResourceCurrent`.
Instances without `held` read as `initial`. `soul_trinkets` is the example: set
`mode: "accumulating"`, `initial: 0`, and `recharge: []`; Death's Friend refill remains in
the Missing trigger cluster. Integrity must reject a `spent` value on accumulating
resources and reject `initial > max`. Do not reinterpret `spent`: `spent: 0` would
incorrectly mean a full set for a collected resource.

### 1.6-P-accumulating-resources-impl [A]
- Implement the representation chosen in the design row. Preserve held quantity when
  proficiency bonus increases; add focused tests.

### 1.6-P-resource-gated-passive-data [A]
- Migrate only `tokens_of_the_departed`, after verifying its exact RAW wording.

### 1.6-P-resource-gated-passive-integrity [A]
- Extend registry integrity to validate every `resourceId` in predicates and expressions,
  including nested references. A typo must not silently resolve to zero.

### 1.6-P-unlimited-uses-re-triage [A+R]
- Separate the one real unlimited-use case, Rage at level 20 (Infinity is not JSON-safe),
  from the other five hits; move those five to Other or Missing trigger and update counts.
- Re-scope the unlimited-uses primitive rows to Rage only.

### 1.6-P-unlimited-uses-design [M] — decided
Represent an unbounded maximum with a new Expr node `{ type: "unbounded" }`, built with
`E.unbounded()`. It evaluates to `Infinity` at runtime while the stored template remains
JSON-safe. Put the Expr type in `entities/rules/expr` and add its evaluator branch in
`evaluate-predicate`. Replace `Infinity` inside `E.table` steps; for example, Rage becomes
`E.when(P.minClassLevel("barbarian", 20), E.unbounded(), E.table(...))`. Integrity must
reject non-finite number literals in templates; check with a `JSON.stringify` round-trip,
while allowing the JSON-safe unbounded Expr node. Guard `mul` and `clamp` against
`0 * Infinity = NaN`.

### 1.6-P rows
For remaining primitives, use a human design note specifying the name, type shape, location
(entity/rule/data), what it replaces, and one example id to migrate. Implementations add the
type, three-valued evaluator branch (`unknown -> undefined`), and unit tests without data
changes. Data rows migrate exactly their listed example. Integrity rows validate primitive
references in `registry-integrity`.

### 1.7 Exit [A+R]
- Update `engine.md`, `overrides.md`, `architecture.md` (remove fixed items from Known Structural Issues), regenerate coverage doc.
- Gate: coverage matrix has no unowned gaps; every gap cluster is modeled / descriptive / deferred.

---

## 3. Session Log

| Date | Agent | Row | Commit hash | Notes |
|---|---|---|---|---|
| 2026-12-10 | Copilot | 1.1a | `7c2d11e` | Added deterministic gap inventory collector and `gaps` npm script. |
| 2026-12-10 | Copilot | 1.1b | `887a54b` | Classified 708 raw gap hits across 11 clusters with 708/708 coverage. |
| 2026-12-10 | Copilot | 1.1c | `d86ab60` | Scoped clusters and added model-cluster primitive rows; next CURRENT is 1.2a. |
| 2026-12-10 | Copilot | 1.2a | `89f1327` | Enforced action `requires` predicates with open target-unknown policy; status gates block and target-dependent requirements remain available. |
| 2026-12-10 | Copilot | 1.2b | `4b35a8f` | Injected cycle-safe resource resolution into stat/advantage evaluation contexts; Cloud and Fire Rune passives now gate on current charges. |
| 2026-12-10 | Copilot | 1.2c-impl | `59f4276` | Confirmed half-casters round down for single-class caster levels, extracted explicit caster-level rounding, and added level 1-20 Paladin/Ranger coverage. |
| 2026-12-11 | Copilot | 1.2d | `e46e66e` | Shared `tool_pb_doubling` across generated tool expertise and Fire Rune templates so they stack once rather than doubling twice. |
| 2026-12-12 | Copilot | 1.2e | `e45e53f` | Recovered hit dice on long rest by a named formula, spending recovery from largest dice first, with single-class, multiclass, and already-full coverage. |
| 2026-12-12 | Copilot | 1.3a | `4201e80` | Added the override coverage matrix test and generated `docs/overrides-coverage.md` for patchable, adjustable, structural, and consumer coverage. |
| 2026-12-12 | Copilot | 1.3b | `db8dfac` | Reviewed override levels and recorded the feature-description gap in `docs/overrides.md`; next CURRENT is 1.4a. |
| 2026-12-12 | Copilot | 1.4a | `0400d4b` | Wired modifier instantiation and refresh to resolved modifier templates, reused one override context through stat pool refresh, and added fast-movement coverage. |
| 2026-12-13 | Copilot | 1.4b | `c989adf` | Resolved status grants, `limitStat`, and `bindsSourceEffects` through active override contexts; concentration limit and source-binding cascade coverage added. |
| 2026-12-13 | Copilot | 1.4c | `e72e004` | Memoized `buildOverrideContext` by character class identity with acquisition, feature-choice, and extra-ID invalidation; added reuse and recomputation coverage. |
| 2026-12-13 | Copilot | 1.5a | `2e3b272` | Chose describe-only `"feature"` overrides plus mechanic fields on actions/resources; selected the `"overrides"` localization namespace. |
| 2026-12-13 | Copilot | 1.5b | `7ad69a7` | Added the describe-only `"feature"` override kind, feature template lookup, registration validation, and focused resolution/registry coverage. |
| 2026-12-13 | Copilot | 1.5c | `8b77589` | Added localized description composition with priority ordering, prepend/replace/append modes, locale fallback, and empty-base handling. |
| 2026-12-13 | Copilot | 1.5d | `661924c` | Added focused locale-specific description override coverage for Spanish/English text and English fallback. |
| 2026-12-14 | Copilot | 1.6a | `ec67084` | Added optional full/partial/descriptive modeling metadata to `FeatureTemplate` and focused partial/descriptive listing coverage. |
| 2026-12-15 | Copilot | 1.6-P-resource-gated-passive-design | `0e3c65f` | Formalized the existing condition-based resource-gated passive; recorded Rune correction, inventory re-triage, accumulating-resource, and integrity follow-ups. |
| 2026-12-15 | Copilot | 1.6-fix-rune-passives | `12a0e75` | Removed Rune Knight charge conditions from five passives and replaced Rune-specific charge-gating assertions with Rune data regression and homebrew fixtures. |
| 2026-12-15 | Copilot | 1.6-gap-inventory-recount | `10aadaf` | Historical raw recount: 711 hits including one test hit. Its 711/711 category claim is superseded by the filtered, rule-based hit list. |
| 2026-12-15 | Copilot | 1.6-P-resource-gated-passive-re-triage | `724c950` | Historical split: 39 resource-value passives, 20 fallback payers, 13 recharge variants. These counts are superseded by the hit list. |
| 2026-12-16 | Copilot | 1.6-P-status-bound-effect-re-triage | `094ad38` | Defined primary-capability ownership for status/roll/equipment overlaps; retained 73 status-bound hits with no double counting. |
| 2026-12-16 | Copilot | 1.6-P-resource-gated-passive-impl | `5db708e` | Required resource resolvers in stat and advantage condition evaluation contexts and kept resource-gated on/off coverage green. |
| 2026-12-17 | Copilot | 1.6-P-accumulating-resources-design | `0942df7` | Chose explicit held counts for accumulating resources; `soul_trinkets` starts at zero and held quantities remain stable as max changes. |
| 2026-12-17 | Copilot | 1.6-P-unlimited-uses-re-triage | `9a71e0a` | Kept Rage at level 20 as the only unlimited-use case; moved five rest/recovery/reuse trigger hits to Missing trigger. |
| 2026-12-17 | Copilot | 1.6-P-unlimited-uses-design | `d6ea57f` | Chose a JSON-safe `unbounded` Expr node that evaluates to `Infinity` at runtime for Rage at level 20. |
| 2026-12-23 | Copilot | 1.6-P-accumulating-resources-impl | `f6636e4` | Implemented accumulating resources with held quantities, initial values, clamped reads, held-based deltas/recharge, and focused coverage. |
| 2026-12-24 | Copilot | 1.6-gap-inventory-hit-list | `5b6b437` | Added the 710-record non-test hit list, ordered classification rules, and rule-derived inventory; verified source lines and first-match assignments, with 137 hits left unclassified. |
| 2026-12-24 | Copilot | 1.6-P-variable-cost-re-triage | `47637e9` | Split all 20 rule-derived variable-cost hits into costOptions data-only, paid-parameter effect, and missing spell-level/target-information groups with a one-line reason per occurrence. |
| 2026-12-25 | Copilot | 1.6-gap-inventory-hit-list | `a45449b` | Merged consecutive comments into 634 non-test hits, applied ordered text/ID rules, and tagged 8 unmatched occurrences deferred. |
| 2026-12-25 | Copilot | 1.6-P-resource-gated-passive-re-triage | `a45449b` | Recomputed the merged inventory split: 0 resource-value passives, 22 fallback payers, and 8 recharge variants. |
| 2026-12-25 | Copilot | 1.6-P-status-bound-effect-re-triage | `a45449b` | Triaged 125 status-bound hits into six exclusive buckets with every hit ID and location. |
| 2026-12-26 | Copilot | 1.6-P-hp-effect-design | `c6fb93b` | Chose owner-only deterministic healing/temp HP effects, resolved max HP expressions, and Wholeness of Body as the sole example. |
| 2026-12-26 | Copilot | 1.6-P-variable-cost-design | `377a4e0` | Scoped payment parameters to the chosen cost option and assigned the Balm migration and group (a)/fallback-payer data rows. |
| 2026-12-26 | Copilot | 1.6-P-status-bound-effect-design | `aa0940d` | Chose informational defense grants, status start/end triggers, and a separate closed-policy requires fix; mapped uncovered hits to existing support or Phase 2. |
| 2026-12-26 | Copilot | 1.6-P-unlimited-uses-impl | `70d182f` | Added JSON-safe `{ type: "unbounded" }` Expr support, Infinity runtime evaluation, and 0-times-Infinity guards with focused coverage. |
| 2026-12-26 | Copilot | 1.6-P-movement-senses-design | `caae43b` | Chose movement/sense stat models, dependency tiers, open localized IDs, speed-zero targets, and example migrations. |
| 2026-12-26 | Copilot | 1.6-P-hp-effect-impl | `7948f01` | Added owner-only heal/temp HP action effects, setTempHp for the manual control, resolved E.hp("max"), and clamp/non-stack/death-save tests. |
| 2026-12-26 | Copilot | 1.6-P-hp-effect-data | `fc65735` | Migrated only Wholeness of Body to a heal effect for three times Monk level. |
| 2026-12-26 | Copilot | 1.6-P-hp-effect-integrity | `f4e8609` | Added finite healing/temp HP amount validation and exact Wholeness of Body cost/heal migration integrity coverage. |
| 2026-12-26 | Copilot | 1.6-P-movement-senses-impl | `55ef71f` | Added movement/sense stat models, exact serialization and targeting, tiered stat resolution, and focused coverage. |
| 2026-12-26 | Copilot | 1.6-P-movement-senses-data | `129d0e7` | Migrated Eagle flight equal to walking speed while raging and Stone Rune 120-foot darkvision; updated the option-grant golden snapshot. |
| 2026-12-26 | Copilot | 1.6-P-movement-senses-integrity | `a3e84d8` | Added movement/sense registry integrity checks and enforced dependency tiers in the full stat-resolution pass. |
| 2026-12-26 | Copilot | 1.6-fix-action-requires | `89f1327` | Enforced action `requires` predicates in availability through `isSatisfied`; added Rage, Frenzy, Storm Rune, and target-dependent coverage. |
| 2026-12-26 | Copilot | 1.6-data-option-prerequisites | `3d74ca6` | Added existing predicate-based eligibility requirements for the nine Warlock pact and level invocation prerequisites. |
| 2026-12-26 | Copilot | 1.6-data-ranger-primaryabilities | `06b6b83` | Populated Ranger primary abilities as Dexterity and Wisdom. |
| 2026-12-26 | Copilot | 1.6-P-resource-gated-passive-data | `a33b8f0` | Migrated Tokens of the Departed to an accumulating soul trinket resource and a resource-gated Constitution save advantage. |
| 2026-12-26 | Copilot | 1.6-P-resource-gated-passive-integrity | `80e3655` | Added nested resource-reference registry integrity and verified the Tokens of the Departed accumulating resource. |
| 2026-12-26 | Copilot | 1.6-P-status-bound-effect-impl | `a6cfce6` | Added defense templates and registry, defense grants for features/options/statuses, 5e damage effectiveness combination, and focused status-bound tests. |
| 2026-12-26 | Copilot | 1.6-P-status-bound-effect-data | `28fb642` | Migrated Rage B/P/S resistance to a base defense template and the active `raging` status grant. |
| 2026-12-26 | Copilot | 1.6-P-status-bound-effect-integrity | `0f5b2d7` | Added defense grant, damage type, status ID, nested resource, and Rage registry integrity coverage; next CURRENT is 1.6-P-status-timing-triggers-impl. |
| 2026-12-26 | Copilot | 1.6-P-status-timing-triggers-impl | `42317c3` | Added action/combat lifecycle expiry conditions and sweep events, with damage/healing trigger integration and focused matching coverage. |
| 2026-12-26 | Copilot | 1.6-P-variable-cost-impl | `ca68cb8` | Scoped selected payment params into action effect expression contexts and added heal, temporary HP, resource gain, and status-duration coverage. |
| 2026-12-26 | Copilot | 1.6-P-variable-cost-data | `2549ece` | Migrated Balm of the Summer Court to a range cost capped by remaining dice and half druid level, with parameter-fed temporary HP. |
| 2026-12-26 | Copilot | 1.6-P-variable-cost-integrity | `068adb9` | Added action-effect parameter integrity so every cost option declares each E.param referenced by supported Num effect fields. |
| 2026-12-26 | Copilot | 1.6-data-variable-cost-migrate | `0eefa00` | Migrated Experimental Elixir creation and Steel Defender revival to any-spell-slot cost options with localized labels. |
| 2026-12-26 | Copilot | 1.6-data-fallback-payers | `1c847ae` | Migrated fallback-payer actions to alternate `costOptions`, moved spending out of effects, and added localized labels and integrity coverage. |
| 2026-12-26 | Copilot | 1.6-P-unlimited-uses-data | `1285542` | Migrated Rage at level 20 from a JSON-unsafe Infinity table step to `E.unbounded()` behind a barbarian level-20 predicate; added level-20 resource coverage. |
| 2026-12-26 | Copilot | 1.6-P-unlimited-uses-integrity | `9a629f2` | Added registry integrity coverage rejecting non-finite resource maxima and verifying Rage level-20 uses the JSON-safe unbounded branch. |
| 2026-12-27 | Copilot | 1.7 | `c5a5c3c` | Closed the Phase 1 exit gate by updating engine and override docs, removing resolved structural issues, and regenerating the coverage matrix. |

## 4. Open questions

Agent-answered (from repo):
- A1: every consumer of `lookupModifierTemplate`/`getModifierTemplateById` (for 1.4a).
- A2: every consumer of `getStatusTemplateById` (for 1.4b).
- A3: every place building an `EvaluationContext` (for 1.2b).

Human-answered:
- B1: target-dependent `requires` policy (default: open).
- B2: half-caster table (1.2c) — standard half-casters round down by `floor(level / 2)`; only Artificer round-up applies.
- B3: hit dice spread order (default: largest first).
- B4: description override localization namespace name — resolved to `"overrides"`.

## 5. Definition of done
- [x] All rows DONE, tsc/lint/tests/golden green
- [x] `gap-inventory.md` fully scoped
- [x] `overrides-coverage.md` has no unowned gaps
- [x] Docs updated
- [x] Deviations reviewed

## 6. Deviations / Findings

- Rune Knight passive charge conditions are incorrect: RAW passives persist while the
  inscribed object is worn or carried, even at 0 charges. Correct the data, not the engine;
  equipment gating is deferred to the items phase.
- The earlier "Unlimited uses" total of 6 is superseded by the rule-based hit list. The
  current rules identify the Rage hit; other matches are classified by their raw text or
  remain unclassified.
- Reconciliation: the raw collector emitted **711** source-line hits, including one test hit.
  Excluding that test occurrence produced **710** non-test hits. Merging consecutive `//`
  comment lines into one occurrence, anchored at the first line with all comment text retained,
  produced the current **634** hit list; the 76-count reduction is comment-block consolidation,
  not discarded evidence. The collector and raw output remain unchanged.
- The current ordered rules classify the 634 merged hits with 8 remaining unclassified.
  Those 8 retain `cluster: "unclassified"` and `ruleId: null` and have
  `manualTag: "deferred"`. Rule-derived counts and hit records are in
  `gap-inventory.md` and `gap-inventory-hits.json`.
- Confirmed reconciliation is 711 raw hits, 710 after excluding the one test hit, and 634
  after merging comment blocks. The outputs `gap-inventory.raw.md`, `gap-inventory.md`,
  `gap-inventory-hits.json`, and `gap-classification-rules.md` all decode as valid UTF-8.
- `1.6-P-resource-gated-passive-data` is eligible because its implementation dependency is
  DONE; it remains TODO behind earlier eligible rows. After the HP-effect implementation,
  `1.6-P-hp-effect-data` is the sole CURRENT row.
- Repeated owner IDs can represent distinct merged comments at separate source locations.
  Assign each `file:first-line` occurrence once; do not count one occurrence in multiple
  clusters. ID triage rules scope duplicate IDs by file where necessary.
- Status-bound re-triage covers 125 current hits; all six mutually exclusive buckets and their
  hit IDs/locations are recorded in `gap-inventory.md`. The resource-gated re-triage now has
  0 resource-value passives, 22 fallback payers, and 8 recharge variants.
- Fallback payers ("spend a charge or a slot") belong to `costOptions`; initiative-triggered
  recharge belongs to Missing trigger; equipment-gated passives belong to the items phase.
- Re-triage board update: `1.6-gap-inventory-hit-list` remains DONE;
  `1.6-P-resource-gated-passive-re-triage` was refreshed and remains DONE; and
  `1.6-P-status-bound-effect-re-triage` is DONE. The HP-effect, variable-cost,
  status-bound-effect, and movement/senses design rows are DONE. With HP-effect implementation
  and data migration complete, `1.6-P-hp-effect-integrity` is the sole CURRENT row. Option-prerequisite and Ranger
  primary-ability rows remain data-only and are not exit-gate blockers.
- CURRENT selection conflict after `1.6-data-ranger-primaryabilities`: completing it leaves
  multiple eligible TODO rows, including resource-gated passive data, status-bound effect
  implementation, status timing trigger implementation, variable-cost implementation,
  variable-cost data migration, fallback payer migration, and unlimited-uses implementation.

## 7. Phase 2 backlog

- `deferred-encounter-phase`: per-target marks and target state, including Hunter's Mark,
  Hexblade's Curse targets, and Unwavering Mark.
- `phase2-backlog`: `barbarian.relentless_rage`. Its accumulating state can count DC increases
  and reset on rest, but the engine needs a successful-saving-throw trigger to increment it.
- Other status-bound hits in the "new expiry triggers" and "other" buckets that are not
  expressible through existing status mechanics or the phase 1 status timing triggers remain
  `phase2-backlog`; do not open new Phase 1 design rows for them.
- `descriptive-only`: jump distance, travel pace, hover, and special senses without a range.
- `phase2-backlog`: ability-score maximum increases (such as Primal Champion 24); retain the
  existing clamp-in-formula workaround.
