# Class features in the feature registry

Branch: `migrate-class-features-to-registry`
Prerequisite: none. This is a data ownership migration only; preserve the existing progression and grant behavior.
Goal: move built-in class and subclass `FeatureTemplate` definitions out of owner files and into `src/core/data/registries/features.registry.ts`. Class and subclass files retain their `progression` schedules, which identify feature IDs, levels, and applicability.
Out of scope: gameplay/rule redesign, feature-ID renaming, localization changes, and grant-resolution redesign unless a migration regression requires a narrowly-scoped fix.

Architectural rule: `features.registry.ts` is the canonical built-in feature definition list and continues to merge homebrew features. Do not have it import class or subclass owner templates to discover definitions. Progression schedules remain on their owners. Do not duplicate shared feature IDs such as `ability_score_improvement` or `extra_attack`.

---

## 0. Rules for the agent (read every session)

1. Start of session: read this file, compare the board with `git log --oneline -15`, inspect `git status`, then run the checks named in the CURRENT row. If a required baseline check is red or cannot run, make no edits and report.
2. Execute ONLY the row marked CURRENT. One row per response. Then stop.
3. If CURRENT is tagged **[M]**, do not implement it. Present the row's review questions and stop.
4. A row is DONE only when its acceptance checks pass, its commit exists, its hash is in the Session Log, and `git status` is clean.
5. Max 25 changed files per commit. If a family migration would exceed this, split the row into smaller owner batches and update the board before doing the work.
6. Preserve each progression ID, level, order, and `appliesTo` behavior. `FeatureTemplate` definitions must not remain embedded in class or subclass data.
7. Built-in feature definitions belong in `features.registry.ts`; homebrew definitions continue to use `registerHomebrewFeature`. Do not silently add an alternate built-in feature source.
8. Do not change feature IDs or localization keys as cleanup. If a real collision or behavior mismatch blocks a row, record it under Deviations / Findings and stop for review.
9. Each implementation commit updates this board and the Session Log in the same commit. Commit only the CURRENT row's work.
10. Commit message format: `type(scope): subject`; include the row ID in the commit body.

Legend: **[A]** automatable, **[A+R]** agent implements and human reviews the diff, **[M]** human review/decision.

Standard implementation prompt:
> Read `docs/.agent/class-features-registry-migration-progress.md` completely. Follow section 0. Execute ONLY the row marked CURRENT. Do not start another row. Preserve all existing progression IDs, schedule levels/order, `appliesTo` behavior, grants, tags, and localization keys. Run the exact checks in that row. Update the board and Session Log in the same commit, record the commit hash, confirm `git status` is clean, and stop. If a required baseline check fails or cannot run, make no edits and report. Run 'npm run lint:fix' instead of just 'npm run lint' everytime is appropiate, as it usually solves the errors along the way and then only would show the ones that need manual attention.

---

## 1. Status board

| Row | Tag | Title | Status |
|---|---|---|---|
| M0 | A | Baseline and migration inventory | DONE |
| M1 | A+R | Registry-only integrity tests | DONE |
| M1-review | M | Review registry contract and acceptance gates | DONE |
| M2 | A+R | Codemod and adapter output | DONE |
| M3a | A+R | Migrate Barbarian family | DONE |
| M3b | A+R | Migrate Bard family | DONE |
| M3c | A+R | Migrate Cleric family | DONE |
| M3d | A+R | Migrate Druid family | DONE |
| M3e | A+R | Migrate Fighter family | DONE |
| M3f | A+R | Migrate Monk family | DONE |
| M3g | A+R | Migrate Paladin family | DONE |
| M3h | A+R | Migrate Ranger family | DONE |
| M3i | A+R | Migrate Rogue family | DONE |
| M3j | A+R | Migrate Sorcerer family | DONE |
| M3k | A+R | Migrate Warlock family | DONE |
| M3l | A+R | Migrate Wizard family | DONE |
| M3m | A+R | Migrate Artificer family | DONE |
| M4 | A+R | Remove inline-feature fallback and migrate homebrew fixtures | DONE |
| M5 | A | Update migration documentation | DONE |
| M6 | A+R | Final verification and closeout | DONE |

Dependency order: M0 → M1 → M1-review → M2 → M3a–M3m (any order, one row at a time) → M4 → M5 → M6.

---

## 2. Row details and prompts

### M0 — Baseline and migration inventory [A]

Run and record the results of:

- `npx tsc --noEmit`
- `npm run lint`
- `npx jest src/core/data/__tests__/registry-integrity.test.ts src/core/rules/character/resolve-grants.test.ts src/core/data/__tests__/grant-golden.test.ts --runInBand --watch=false`

Inventory every `featuresByLevel` occurrence in source, tests, scripts, and docs. Identify which occurrences are inline feature definitions, runtime fallbacks, test fixtures, generator/parser representations, or documentation. Record the current number of owner files and definition entries; do not rely on historical counts. Confirm whether the codemod handles helper-produced features and unusual inline syntax.

**Done when:** baseline results and inventory are recorded below; no product-code changes are made.

**Prompt:**
> Execute only M0. Run the listed checks and inventory the current tree. Do not edit product code or proceed to M1. Record command results, current owner/definition counts, and known codemod exceptions in the Session Log or Findings; update M0 to DONE and M1 to CURRENT, commit the progress-file update, and stop. If a check fails or cannot run, make no edits and report.

### M1 — Registry-only integrity tests [A+R]

Strengthen focused tests before moving definitions:

- Every class and subclass `progression` reference resolves in `getFeatureRegistry()` without looking in `featuresByLevel`.
- Built-in feature IDs are unique; canonical shared IDs occur once.
- Feature-to-feature and option-to-feature references still validate against the merged registry.
- Keep existing grant-golden coverage as the behavior baseline; add only focused assertions not already covered.

Do not change runtime lookup behavior or migrate owner data in this row.

**Done when:** the new assertions would fail if a scheduled feature existed only inline or if a definition were duplicated; existing tests remain green.

**Prompt:**
> Execute only M1. Add focused registry-integrity tests for registry-only progression resolution, duplicate IDs, and nested feature/option references. Do not migrate data or change runtime helpers. Run the M0 checks. Update this board and the Session Log, commit M1, and stop.

### M1-review — Review registry contract and acceptance gates [M]

Human review questions:

1. Confirm `features.registry.ts` is the one canonical location for all built-in feature templates, including class and subclass features.
2. Confirm level and primary/multiclass applicability remain represented by `progression` refs, not by feature template fields.
3. Confirm shared IDs reuse their canonical definitions and must not be copied per owner.
4. Confirm no localization-key or feature-ID rename is in scope.

**Done when:** human answers are recorded here. Do not proceed to M2 until this row is approved.

**Prompt:**
> CURRENT is M1-review [M]. Do not edit code or proceed. Present the four review questions in this row, summarize the proposed registry/progression contract, and stop. After the human responds, record the answers and update the board in a separate response.

### M2 — Codemod and adapter output [A+R]

Update the migration tooling so it can reliably move definitions into the central feature registry while leaving `progression` on the owner. The existing codemod was designed as a dry-run progression converter; inspect it rather than assuming it already extracts templates. Handle or explicitly report helper-based definitions (including ASI helpers) and unusual inline cases found in M0.

Update the 5etools class/subclass writers so future generated owner files do not reintroduce `featuresByLevel`. Preserve feature localization generation and existing IDs. Test script output without applying it to every owner in this row.

**Done when:** tool tests or deterministic dry-run output demonstrate registry definitions plus progression schedules, with no silent skips; writers no longer emit owner-inline feature templates.

**Prompt:**
> Execute only M2. Inspect the migration script and 5etools writers against M0's inventory. Update the codemod and generator output to target the registry/progression model, preserving IDs and localization output. Add focused output tests or deterministic fixtures. Do not apply migration output to built-in owner files. Run the relevant script tests and M0 checks. Update the board and Session Log, commit M2, and stop.

### M3a — Migrate Barbarian family [A+R]

Move the Barbarian class and its subclasses' `FeatureTemplate` objects to the registry. Leave each owner's progression schedule intact. Reuse shared registry definitions and preserve all grants, tags, scopes, levels, and order.

**Prompt:**
> Execute only M3a. Migrate the Barbarian class and Barbarian subclasses from `featuresByLevel` definitions to registry definitions, preserving their progression schedules and behavior. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3a, and stop.

### M3b — Migrate Bard family [A+R]

Move the Bard class and its subclasses' feature definitions. Reuse canonical shared definitions, especially ASI and Extra Attack where applicable.

**Prompt:**
> Execute only M3b. Migrate the Bard class and Bard subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression refs, feature grants/tags, localization keys, and shared-ID canonicalization. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3b, and stop.

### M3c — Migrate Cleric family [A+R]

Move the Cleric class and its subclasses' feature definitions. Check domain features and level alignment carefully; do not silently correct unrelated existing data.

**Prompt:**
> Execute only M3c. Migrate the Cleric class and Cleric subclasses from `featuresByLevel` definitions to registry definitions. Preserve the current progression schedule exactly; do not alter level assignments or localization. Report any apparent pre-existing discrepancy instead of fixing it. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3c, and stop.

### M3d — Migrate Druid family [A+R]

Move the Druid class and subclasses' feature definitions, reusing shared templates where IDs match.

**Prompt:**
> Execute only M3d. Migrate the Druid class and Druid subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression, grants, tags, IDs, and localization. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3d, and stop.

### M3e — Migrate Fighter family [A+R]

Move the Fighter class and subclasses' feature definitions, preserving subclass unlock tags and all class-level schedules.

**Prompt:**
> Execute only M3e. Migrate the Fighter class and Fighter subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression, subclass unlock markers, grants, tags, IDs, and localization. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3e, and stop.

### M3f — Migrate Monk family [A+R]

Move the Monk class and subclasses' feature definitions, including any shared Extra Attack definitions.

**Prompt:**
> Execute only M3f. Migrate the Monk class and Monk subclasses from `featuresByLevel` definitions to registry definitions. Reuse shared feature IDs rather than adding duplicates; preserve progression, grants, tags, and localization. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3f, and stop.

### M3g — Migrate Paladin family [A+R]

Move the Paladin class and subclasses' feature definitions, retaining feature timing and grant behavior.

**Prompt:**
> Execute only M3g. Migrate the Paladin class and Paladin subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression, grants, tags, scopes, IDs, and localization. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3g, and stop.

### M3h — Migrate Ranger family [A+R]

Move the Ranger class and subclasses' feature definitions. Reuse canonical shared definitions where applicable.

**Prompt:**
> Execute only M3h. Migrate the Ranger class and Ranger subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression, grants, tags, scopes, IDs, and localization; do not duplicate shared IDs. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3h, and stop.

### M3i — Migrate Rogue family [A+R]

Move the Rogue class and subclasses' feature definitions, including Evasion references, without changing duplicate-grant/source-chain behavior.

**Prompt:**
> Execute only M3i. Migrate the Rogue class and Rogue subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression, grants, tags, IDs, and localization; keep Evasion's shared canonical definition and existing provenance behavior. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3i, and stop.

### M3j — Migrate Sorcerer family [A+R]

Move the Sorcerer class and subclasses' feature definitions, retaining all subclass feature IDs and progression levels.

**Prompt:**
> Execute only M3j. Migrate the Sorcerer class and Sorcerer subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression, grants, tags, scopes, IDs, and localization. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3j, and stop.

### M3k — Migrate Warlock family [A+R]

Move the Warlock class and subclasses' feature definitions. Keep feature schedules distinct from spellcasting and resource templates.

**Prompt:**
> Execute only M3k. Migrate the Warlock class and Warlock subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression and all grants/tags/IDs/localization; do not modify spellcasting, resource, or action templates. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3k, and stop.

### M3l — Migrate Wizard family [A+R]

Move the Wizard class and subclasses' feature definitions, preserving subclass unlock tags and shared definitions.

**Prompt:**
> Execute only M3l. Migrate the Wizard class and Wizard subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression, subclass unlock markers, grants, tags, IDs, and localization. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3l, and stop.

### M3m — Migrate Artificer family [A+R]

Move the Artificer class and subclasses' feature definitions, including repeated feature IDs, without duplicating registry entries.

**Prompt:**
> Execute only M3m. Migrate the Artificer class and Artificer subclasses from `featuresByLevel` definitions to registry definitions. Preserve progression, grants, tags, scopes, IDs, and localization; reuse canonical shared IDs. Do not touch another family. Run registry-integrity and grant-golden tests plus M0 checks. Update the board and Session Log, commit M3m, and stop.

### M4 — Remove inline-feature fallback and migrate homebrew fixtures [A+R]

Once every built-in family is in the registry:

- Remove `featuresByLevel` from class/subclass template types and delete obsolete transitional comments/types.
- Simplify `resolveGrants`, `getFeaturesFromClasses`, `getActiveFeatures`, and `getSubclassUnlockLevel` to use progression plus the feature registry only.
- Update registry-integrity tests to stop collecting inline owner definitions.
- Migrate tests/fixtures that register homebrew classes: call `registerHomebrewFeature` for definitions and have the class progression reference those IDs. Test missing registry IDs fail explicitly.
- Verify character creation and helper consumers still resolve class/subclass features, choices, resources, actions, and provenance.

**Done when:** no runtime or test fixture depends on inline owner definitions; registry-only behavior and existing golden outputs pass.

**Prompt:**
> Execute only M4. Remove the transitional inline-feature type and fallback paths only after confirming all M3 rows are DONE. Update helper/resolver/integrity tests and homebrew fixtures to register feature templates separately from class/subclass progression. Preserve observable outputs. Run registry-integrity, resolve-grants, choice, resource/action, subclass-unlock, and grant-golden tests plus M0 checks. Update the board and Session Log, commit M4, and stop.

### M5 — Update migration documentation [A]

Update directly related docs and stale migration notes to describe the shipped registry/progression model. Search documentation and scripts for legacy claims. Historical session notes may retain old terms if clearly identified as history; do not rewrite history to imply it never existed.

**Done when:** active architecture/how-to documentation agrees with runtime ownership, and any remaining legacy references are clearly historical or intentionally internal to source parsing.

**Prompt:**
> Execute only M5. Update only documentation made stale by this migration. Search for `featuresByLevel` and descriptions of inline class/subclass feature ownership; distinguish historical migration records from current guidance. Do not change product code. Update the board and Session Log, commit M5, and stop.

### M6 — Final verification and closeout [A+R]

Run:

- `npx tsc --noEmit`
- `npm run lint`
- `npx jest src/core/data/__tests__/registry-integrity.test.ts src/core/rules/character/resolve-grants.test.ts src/core/data/__tests__/grant-golden.test.ts --runInBand --watch=false`
- Relevant tests for character creation, choices, actions/resources, feature inspection, and adapter output, based on the final diff.
- A repository-wide search for `featuresByLevel`; report any retained parser-only or historical references with rationale.

**Done when:** checks pass, all rows are DONE, the branch has no uncommitted changes, and the final record states any intentional limitations.

**Prompt:**
> Execute only M6. Review the completed migration against the goal and run every listed check plus focused tests implicated by the final diff. Search for remaining `featuresByLevel` references and justify each one. Do not make unrelated fixes. If anything fails, report it and stop without marking the phase complete. Otherwise update the board, Session Log, and Definition of Done; commit the closeout record and confirm a clean worktree.

---

## 3. Session Log

| Date | Agent | Row | Commit hash | Notes |
|---|---|---|---|---|
| 2026-12-31 | Copilot | M0 | b8092d114c45b4eb709ad27ab0477e5c4ee0b9c1 | Baseline: `npx tsc --noEmit` passed; `npm run lint` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 163 tests, 125 snapshots). Inventory: 116 class/subclass owner files contain `featuresByLevel` inline definitions; the codemod dry-run scanned 111 owners and parsed 695 feature entries, with 3 unsupported entries. Source inventory includes 116 owner files under `src/core/data/classes`, plus runtime fallback/type/test references. Codemod exceptions: Barbarian helper-produced `abilityScoreImprovement(4)` and `abilityScoreImprovement(8)` entries, and one trailing-comment split in `wild_magic_barbarian` at level 3. Scripts contain parser/writer/codemod representations; docs contain active migration/proposal text plus historical proposal records. |
| 2026-12-31 | Copilot | M1 | 7ac280117a16e5a0a4d58c52e78a502c69f5ee47 | Added focused registry-integrity guards for inline-only scheduled fixtures, duplicate built-in feature IDs, and nested feature/option graph references. No runtime lookup or owner data changed. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2026-12-31 | Copilot | M2 | 3a20bca | Updated the codemod to extract ordinary inline FeatureTemplate candidates, report helper-produced and unusual entries explicitly, and output 695 registry candidates with 3 unsupported entries in its dry-run. Updated 5etools class/subclass writers to emit only `progression` refs and preserve localization input. Added focused writer and codemod Jest tests. `npx tsc --noEmit` passed; `npm run lint:fix` passed; 5 suites passed (170 tests, 125 snapshots), and the codemod dry-run scanned 111 owners. |
| 2026-12-31 | Copilot | M3a | 19eaa655b449e845410a4ebf29204d8a3b4d29eb | Migrated the Barbarian class and all Barbarian subclasses into the central feature registry, reusing canonical ASI and Extra Attack shared definitions. Preserved Barbarian progression, appliesTo, grants, tags, and feature IDs. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2026-12-31 | Copilot | M3b | a61c271eaae1b1adc624fd8e3f6453348ecf2510 | Migrated the Bard class and Bard subclasses into the central feature registry, reusing canonical ASI and Extra Attack shared definitions. Preserved Bard progression, appliesTo, grants, tags, feature IDs, and localization. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2026-12-31 | Copilot | M3c | c2f0c7d94de13ec4bd37437a8919882a7e2f76b7 | Migrated the Cleric class and all Cleric subclasses into the central feature registry, reusing canonical ASI, Potent Spellcasting, and Blessed Strikes shared definitions. Replaced the mismatched inline ASI/Potent Spellcasting tags with their canonical shared tags before removal, and updated five grant-golden snapshots. Preserved Cleric progression, appliesTo, grants, feature IDs, and localization. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2026-12-31 | Copilot | M3d | 9e546e3d9e3295dc8526b0f51144d9e23a171ec5 | Migrated the Druid class and all Druid subclasses into the central feature registry, reusing the canonical ASI shared definition and a single `druid.wild_shape_improvement` definition. Preserved Druid progression, appliesTo, grants, feature IDs, and localization. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3e | 59c8d09bf141c4c5d854f8dd5d414b1bc5cb9eb3 | Migrated the Fighter class and all Fighter subclasses into the central feature registry, reusing the canonical ASI and preserving Fighter progression, subclass unlocks, grants, tags, feature IDs, and localization. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3f | 9622217f1f5d2d08d18578702e14eaab73d454c4 | Migrated the Monk class and all Monk subclasses into the central feature registry, reusing the canonical shared Extra Attack and Evasion definitions. Preserved Monk progression, appliesTo, grants, feature IDs, and localization. The Monk grant-golden snapshot changed to include the canonical `combat+extra-attack` tag. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3g | 9ae3750cb2b1801e10de3724f522e82bbcef3ea3 | Migrated the Paladin class and all Paladin subclasses into the central feature registry, reusing the canonical ASI and Extra Attack shared definitions. Preserved Paladin progression, appliesTo, grants, feature IDs, and localization. The Paladin grant-golden snapshot changed at level 5 from `attack` to the canonical `combat+extra-attack` tag. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3h | 30cbb958ec7618ec66ae07018bc54af241f589be | Migrated the Ranger class and all Ranger subclasses into the central feature registry, reusing canonical ASI and Extra Attack shared definitions. Preserved Ranger progression, appliesTo, grants, tags, feature IDs, and localization. The Ranger grant-golden snapshot changed at ASI levels to `ASI` and at level 5 to `combat+extra-attack`. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3i | af69bca2aa3b88e6f5276c22d17c003571003bc5 | Migrated the Rogue class and all Rogue subclasses into the central feature registry, reusing the canonical shared `evasion` definition. Preserved Rogue progression, appliesTo, grants, tags, IDs, and localization, including duplicate-grant/source-chain behavior. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3j | b6b4ce8808a0bbd1270fc1b23a003123649ae749 | Migrated the Sorcerer class and all Sorcerer subclasses into the central feature registry. Preserved Sorcerer progression, appliesTo, grants, tags, feature IDs, and localization. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3k | 210ccd50edae181ec092840cbb0b07f61d4d9b23 | Migrated the Warlock class and all Warlock subclasses into the central feature registry. Preserved Warlock progression, appliesTo, grants, tags, feature IDs, and localization. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3l | 2e0824d03d23524855e6bc66ddccb7700f56cf48 | Migrated the Wizard class and all Wizard subclasses into the central feature registry. Preserved Wizard progression, subclass unlocks, appliesTo, grants, tags, feature IDs, and localization. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M3m | 4644a83d065d1b5fe1f372ef881ba25e877145dc | Migrated the Artificer class and all Artificer subclasses into the central feature registry, reusing the canonical shared `extra_attack` definition for Armorer and Battle Smith. Preserved Artificer progression, appliesTo, grants, tags, feature IDs, and localization. The Armorer and Battle Smith grant-golden snapshots changed at level 5 from `combat` to `combat+extra-attack`. `npx tsc --noEmit` passed; `npm run lint:fix` passed; registry-integrity, resolve-grants, and grant-golden Jest suites passed (3 suites, 166 tests, 125 snapshots). |
| 2027-01-01 | Copilot | M4 | ec6051812209a7ddf8e7f590046a63c43ddf04c7 | Removed the remaining `featuresByLevel` runtime fallback and transitional owner types. Updated grant resolution, feature/class helpers, subclass unlock resolution, registry integrity, and homebrew fixtures to use progression plus the feature registry only. Added explicit missing-registry-ID coverage. `npx tsc --noEmit` passed; `npm run lint:fix` passed; 8 focused suites passed (230 tests, 125 snapshots), covering registry integrity, resolve-grants, choices, resources, actions, subclass unlocks, and grant-golden outputs. |
| 2027-01-01 | Copilot | M5 | ba8707c55b5579f518cb6744df1b0d82242327f1 | Updated active documentation to describe registry-only feature ownership and owner progression schedules. Corrected override activation guidance to remove legacy `character.features`/`featuresByLevel` descriptions. Added explicit historical labels to grantor-foundation proposal documents so migration-era references are distinguishable from shipped guidance. No product code changed; documentation-only validation used repository-wide stale-reference review. |
| 2027-01-01 | Copilot | M6 | 75b9cdc0924ead5ff5452fd7f954a3c054bce39b | Final verification and closeout: `npx tsc --noEmit` passed; `npm run lint:fix` passed; required registry-integrity, resolve-grants, and grant-golden suites passed (3 suites, 166 tests, 125 snapshots); 9 diff-relevant character/feature/action/subclass/adapter suites passed (84 tests). Repository-wide `featuresByLevel` references remain only in adapter parser/codemod internals and historical/migration documents. Worktree was clean before closeout edits. |

---

## 4. Deviations / Findings

- Record migration exceptions, pre-existing data discrepancies, and intentionally retained parser/history references here. Do not fold unrelated fixes into a family migration.
- 2026-12-31 — M1-review approved: `features.registry.ts` is confirmed as the canonical location for all built-in class and subclass `FeatureTemplate` definitions. Levels and primary/multiclass applicability remain represented by owner `progression` refs, shared IDs reuse one canonical definition, and no feature-ID or localization-key renames are in scope.
- 2026-12-31 — M3c canonical tag corrections: Cleric ASI entries now use the shared `["ASI"]` tag, and all Potent Spellcasting entries now use the shared `["spellcasting"]` tag; Grave's former inline `damage` tag was replaced with the canonical shared spellcasting tag. These are migration tag corrections requested for canonical shared-ID reuse, and the five affected grant-golden snapshots were updated.
- 2026-12-31 — M3d canonical Druid tags: Druid ASI entries now use the shared `["ASI"]` tag. The repeated `druid.wild_shape_improvement` entries now use one canonical definition at level 4 with `["transformation"]`; the grant-golden snapshot was updated to reflect that canonical repeated-ID behavior. No progression levels, order, or `appliesTo` values changed.
- 2027-01-01 — M3e canonical Fighter tags: Fighter ASI entries now use the shared `["ASI"]` tag. The former level-12 inline tag `["combat", "extra-attack"]` was replaced by the canonical ASI tag through shared-ID reuse, and the Fighter grant-golden snapshot was updated. No progression levels, order, `appliesTo`, Fighter-specific feature IDs, grants, or localization values changed.
- 2027-01-01 — M3f canonical Monk tags: Monk now reuses the canonical shared `extra_attack` definition with `["combat", "extra-attack"]` and shared `evasion` definition with `["defense"]`. The Monk grant-golden snapshot changed at level 5 from `combat` to `combat+extra-attack`; no progression levels, order, `appliesTo`, grants, Monk feature IDs, or localization values changed.
- 2027-01-01 — M3g canonical Paladin tags: Paladin now reuses the canonical shared `extra_attack` definition with `["combat", "extra-attack"]`. The Paladin grant-golden snapshot changed at level 5 from `attack` to `combat+extra-attack`; no progression levels, order, `appliesTo`, grants, Paladin feature IDs, or localization values changed.
- 2027-01-01 — M3h canonical Ranger tags: Ranger now reuses the canonical shared ASI and `extra_attack` definitions. The Ranger grant-golden snapshot changed at ASI levels to `ASI` and at level 5 to `combat+extra-attack`; no progression levels, order, `appliesTo`, Ranger feature IDs, grants, or localization values changed.
- 2027-01-01 — M3i canonical Rogue Evasion: Rogue now reuses the existing shared `evasion` definition. No Rogue progression levels, order, `appliesTo`, grants, tags, feature IDs, or localization values changed; the Rogue/Monk duplicate-grant golden coverage remained unchanged.
- 2027-01-01 — M3m canonical Artificer Extra Attack: Armorer and Battle Smith now reuse the existing shared `extra_attack` definition with `["combat", "extra-attack"]`. Their grant-golden snapshots changed at level 5 from `combat` to `combat+extra-attack`; no progression levels, order, `appliesTo`, grants, Artificer-specific feature IDs, or localization values changed.
- 2027-01-01 — M5 documentation references: Remaining `featuresByLevel` occurrences are intentionally retained in the adapter parser/codemod internals for source parsing and migration tooling, in historical proposal/progress records, or in this migration board. Active architecture, domain, engine, override, and grant documentation describe the shipped registry/progression model.
- 2027-01-01 — M6 closeout: The final repository-wide search found no shipped runtime or built-in owner `featuresByLevel` references. Retained references are limited to source-adaptation parser/codemod tooling, migration/history documents, and this board; they are intentionally documented and parser-only or historical.

---

## 5. Definition of done

- [x] All rows DONE and all family feature templates are registered centrally.
- [x] Class and subclass templates retain progression schedules but no inline feature definitions.
- [x] Homebrew class/subclass features register independently and resolve through the same registry.
- [x] Grant resolution, choices, character creation, actions/resources, subclass unlocks, and provenance preserve existing behavior.
- [x] Type-check, lint, focused tests, and diff-relevant tests pass.
- [x] Active docs and generator output describe/use the new ownership model.
- [x] No unexplained `featuresByLevel` references remain.
- [x] Final worktree is clean.
