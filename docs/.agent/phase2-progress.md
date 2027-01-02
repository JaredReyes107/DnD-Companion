# Phase 2: Read-only inspection UI

Branch: `feat/phase2-inspection-ui`
Prerequisite: Phase 1 DONE (or at least 1.4, 1.5 and 1.6a), and the grantor refactor (S28) DONE.
Goal: surface what the engine knows (features, grants, chains, action/resource details, override trails). No gameplay behavior changes.
Out of scope: choice picking (Phase 3), data population (Phase 4), homebrew CRUD (Phase 5).

Architectural rule: ALL content assembly lives in `src/core/rules/inspection/` as pure view-model functions returning ids and structured data (no localized strings, no React). Components only render.

---

## 0. Rules for the agent (read every session)

1. Start of session: read this file, compare the board with `git log --oneline -15`, run tsc + lint + tests. If any is red or cannot run, make NO edits and report.
2. Execute ONLY the row marked CURRENT. One row per response. Then stop.
3. If CURRENT is tagged **[M]**, do NOT do it. Print its questions and stop.
4. A row is DONE only when: tsc, lint (`npm run lint:fix`), tests pass; the commit exists; its hash is in the Session Log; `git status` is clean. Never end a response with uncommitted changes.
5. Max 25 changed files per commit (localization en+es pair counts as one). If more, split into board rows.
6. `core/` never imports from `app/`, `components/`, `services/`. View-models never import React.
7. UI strings go through `ui()` with keys added to BOTH `en-ui.ts` and `es-ui.ts` in the same commit. Never hardcode visible text.
8. You cannot judge visuals. For component rows, ship a working, unstyled-but-tidy result using existing styles/colors and list what the human must check on device.
9. Anything noticed outside the row goes to section 6, not into the diff.
10. Commit message: `type(scope): subject` + row id in the body. Update board + Session Log in the same commit.

Legend: **[A]** automatable, **[A+R]** agent does it, human reviews diff (and device), **[M]** human.

---

## 1. Status board

| Row | Tag | Title | Status |
|---|---|---|---|
| 2.1a | A | Localization audit test (report + required namespaces) | DONE |
| 2.1b-i | A | Fix `resources-en` importing spell-slots-es (needs en file) | DONE |
| 2.1b-ii | A | Fix `acton.SelectOption` typo | DONE |
| 2.1b-iii | A | Fix `errors.mainClassRequired` vs `error.mainClassMissing` | DONE |
| 2.1c | M | Missing-text fallback display rule | DONE |
| 2.1d | M | Write English spell slot strings | DONE |
| 2.2a | A | Inspection view-model types | DONE |
| 2.2a-review | M | Review types before building on them | DONE |
| 2.2b | A | `describeChain` | DONE |
| 2.2b-fix | A | Remove false subclass segments from class progression chains | DONE |
| 2.2c | A | `buildFeatureList` | DONE |
| 2.2d | A | `buildActionView` | DONE |
| 2.2e | A | `buildResourceView` | CURRENT |
| 2.3a | A+R | `DetailSheet` component | TODO |
| 2.3b | A+R | `GrantList` + `SourceChain` rows | TODO |
| 2.3c | A+R | `OverrideBadge` | TODO |
| 2.4a | M | Placement decision (tab vs screen) | TODO |
| 2.4b | A | Route, path helper, navigator method, nav doc | TODO |
| 2.5 | A+R | Features screen (grouped list) | TODO |
| 2.6a | A+R | Feature detail sheet (description, tags, grants) | TODO |
| 2.6b | A+R | Chain display + grant tap-through | TODO |
| 2.6c | M | UI strings wording (en/es) for 2.5-2.6 | TODO |
| 2.7 | A+R | Long-press action -> action detail | TODO |
| 2.8 | A+R | Long-press resource -> resource detail | TODO |
| 2.8b | M | Phrasing for recharge/cost lines (en/es) | TODO |
| 2.9 | A+R | Render composed descriptions + trail in all sheets | TODO |
| 2.10 | A | `modeling` badge on feature detail | TODO |
| 2.10b | M | Badge wording and color | TODO |
| 2.11 | A+R | Memoization, docs, QA checklist | TODO |
| 2.11b | M | Device QA | TODO |

Order note: the **[M]** strings rows (2.6c, 2.8b) should be done BEFORE the agent starts the matching UI row, or the agent uses placeholder keys and the human fills text after. Pick one and record it in section 4 (B3).

---

## 2. Step details and prompts

Standard header for every prompt:
> Read `docs/proposals/phase2-progress.md`, follow section 0, execute ONLY the CURRENT row, update the file, commit, record the hash, confirm `git status` is clean, and stop. If tsc, lint or tests cannot run, make no edits.

### 2.1a Localization audit [A]
- Test that walks registries (classes, subclasses, features, resources, actions, options, statuses, check nodes, languages) and reports ids missing `name` or `description` per locale (console report + `docs/proposals/localization-gaps.md`).
- Fails only for `REQUIRED_NAMESPACES = ["abilities","skills","classes","subclasses"]` (constant in the test).
- Checklist: [ ] report deterministic [ ] required namespaces pass or are listed as failing and fixed in a follow-up row.

### 2.1b Small defects [A], three separate commits
- (i) `resources-en.ts` imports `resources_spell_slots_es`. Create `spell-slots-en.ts` with the ES keys and English names/shortNames as a placeholder copy marked `// TODO(2.1d)`, import it. 
- (ii) `CustomPicker` default placeholder key `acton.SelectOption` -> `picker.selectOption`.
- (iii) `CharacterForm` uses `errors.mainClassRequired` for state and `error.mainClassMissing` for display; unify on the existing `error.mainClassMissing` key.
Prompt: *Fix only the single defect listed. Add a test only if trivial.*

### 2.1c Fallback rule [M]
Decide what is shown when text is missing: (a) prettified id, (b) other locale, (c) visible "No description yet" marker. Suggested: other locale, then marker. Record the answer; it becomes the behavior of a `getLocalizedDescriptionOrFallback` helper (added in 2.2/2.6 as needed).

### 2.1d English spell slot text [M]
Replace the placeholder English names in `spell-slots-en.ts`.

### 2.2a View-model types [A]
- `src/core/rules/inspection/inspection.types.ts`:
  - `FeatureView { featureId; tags; modeling?; grants: GrantView[]; sources: SourceChainView[] }`
  - `GrantView` — `{ type: "language"; targetId; modes }` or `{ type: Exclude<FeatureGrant["type"], "language">; targetId }` (resource/action/modifier/advantage/proficiency/choice/override/feature)
  - `SourceChainView = SourceSegment[]`; `SourceSegment` = `{kind:"class"; classId; level} | {kind:"subclass"; subclassId; level} | {kind:"feature"; id} | {kind:"option"; id; poolId} | {kind:"acquisition"; id}`
  - `DurationView` — `ActionDuration` without `timed`, plus `timed` with `minutes: number | null`
  - `CostLineView { resource; direction: "spend" | "gain"; amount: number | {min; max} | {dependsOn: string} | null }`
  - `CostOptionView { id; affordable; failure?; lines: CostLineView[] }`
  - `EffectSummary { type; targetIds; amount? }`
  - `ActionView { id; duration; boards; costOptions: CostOptionView[]; effects: EffectSummary[]; requirement?: {met: boolean}; sources: SourceChainView[]; overrideTrail: AppliedPatch[] }`
  - `RechargeView { trigger; amount: "full" | {kind:"reset"|"delta"; value: number | null}; when? }`
  - `ResourceView { id; category; max; current; recharge: RechargeView[]; sources: SourceChainView[]; overrideTrail: AppliedPatch[] }`
- IDs and evaluated mechanical values only. No localized strings. Override trails stay raw.

### 2.2a-review [M]
Human reviews the types before the rest build on them. Every later row depends on this.

### 2.2b `describeChain` [A]
- Converts `GrantorRef[]` into `SourceChainView`. Tests: Evasion from Rogue 7 and Monk 7 yields two chains; option-granted feature chain; acquisition chain.
- `describeChain` maps the chain it is given in order; it does not add, remove, or infer segments. Source chains come from `resolveGrants`; do not write a second walker.

### 2.2b-fix Remove false subclass segments [A]
- Class progression grants no longer include `instance.subclassId` in their chain. Subclass progression grants keep the subclass segment.
- Confirmed with a Barbarian/Berserker character: Rage and action `rage` have `barbarian.rage` chains without the subclass segment; Frenzy and action `frenzy_start` retain `berserker`.

### 2.2c `buildFeatureList` [A]
- `buildFeatureList(character)` from `resolveGrants`: features grouped by origin (class / subclass / option / acquisition), de-duped by feature id for display, keeping all chains in `sources`. Sorted deterministically (origin, then level, then id).
- Tests with fixtures from `core/rules/__tests__/fixtures.ts` (Fighter 5; Cleric/Life 3; multiclass Rogue 7 / Monk 7).
- Unlock level is the `progression` key. Default actions and table-derived spell/pact slots have no grant, so `sources: []` is valid and the UI needs a fallback.

### 2.2d `buildActionView` [A]
- Uses `resolveTemplateWith("action", id, ctx)` (trail), `resolveCostChoices` (affordability), effect summaries by effect type (ids only).
- Tests: Lay on Hands (range param), Font of Magic (resource params), an overridden action (trail non-empty).
- Source chains come from `resolveGrants`; do not write a second walker. Default actions have no grant, so `sources: []` is valid and the UI needs a fallback.

### 2.2e `buildResourceView` [A]
- Resolved max, current, recharge rules as data, grantors (from template), trail. Tests: Rage 1 and 20, Channel Divinity multiclass, overridden recharge.
- Source chains come from `resolveGrants`; do not write a second walker. Table-derived spell/pact slots have no grant, so `sources: []` is valid and the UI needs a fallback.

Prompt (each): *Build the pure function plus tests only. Do not import React, ui() or localization services. Return ids, not strings.*

### 2.3a `DetailSheet` [A+R]
- `components/ui/DetailSheet.tsx`: modal with title, optional subtitle, children sections, close button. Stateless. Reuse the dark theme from `index.styles` (overlay/window).
- Human device check: scroll with long content, small screens.

### 2.3b `GrantList` + `SourceChain` [A+R]
- Rows with icon-less text, `onPress(ref)` callbacks. Props are view-model types; localization done inside via `getLocalizedName`.
- Human device check: tap target size.

### 2.3c `OverrideBadge` [A+R]
- Small pill shown when `trail.length > 0`; press toggles a trail list (override id, op, field, before/after as plain text).
- Human device check: readability.

### 2.4a Placement [M]
Options: (1) new tab, (2) screen opened from the character sheet header (suggested; avoids a sixth tab), (3) both. Record answer.

### 2.4b Route and navigator [A]
- Add `Paths.features(characterId)` + file route; `useCombatNavigator.goToFeatures`; button in the sheet header. Update `docs/navigation-architecture.md`.

### 2.5 Features screen [A+R]
- `SectionList` by origin, row = name + tags + "x2" badge when `sources.length > 1`; empty state; uses `buildFeatureList` memoized by character identity.
- Human device check: long lists, grouping headers.

### 2.6a Feature detail sheet [A+R]
- Description (composed via Phase 1.5 `resolveDescription` if available, else base), tags, grants via `GrantList`.

### 2.6b Chain display + tap-through [A+R]
- Show each source chain via `SourceChain`; tapping a grant opens the action/resource detail from 2.7/2.8 (if those rows are not done yet, stub with TODO and a log entry).

### 2.6c Strings [M]
Section titles, "Granted by", "Also from", empty state, in en + es.

### 2.7 Action detail [A+R]
- `ActionElement` gets `onLongPress`; `ActionSection` opens `DetailSheet` with: description, slot, boards, cost options (affordable/not), effects summary, requires note, `OverrideBadge`.

### 2.8 Resource detail [A+R]
- `ResourceElement` gets `onLongPress`; sheet shows description, current/max, recharge lines, grantors, `OverrideBadge`.

### 2.8b Phrasing [M]
Human-readable text for recharge rules and cost lines (e.g. "Regains all on a short rest", "Spends 1 per use"), en + es, as ui strings with `{value}` placeholders.

### 2.9 Composed descriptions + trail [A+R]
- All three sheets use `resolveDescription`; `OverrideBadge` everywhere a trail exists. Human review of tone: trail text can be technical.

### 2.10 Modeling badge [A]
- Show `modeling` on the feature detail. Default "full" is hidden; "partial"/"descriptive" shows a note. Colors from a constants file.

### 2.10b Badge wording [M]

### 2.11 Memoization, docs, QA checklist [A+R]
- Memoize all view-models by character identity; docs (`project-structure.md` inspection folder, nav doc); add manual QA checklist to section 7.

### 2.11b Device QA [M]
Run section 7 on a real device with one Fighter, one Cleric, one multiclass.

---

## 3. Session Log

| Date | Agent | Row | Commit hash | Notes |
|---|---|---|---|---|
| 2026-12-27 | Copilot SDK | 2.1a | fc8b334 | Localization audit report and required-namespace assertion |
| 2026-12-27 | Copilot SDK | 2.1b-i | edec51c | Added English spell slot localization and fixed resources-en import |
| 2026-12-27 | Copilot SDK | 2.1b-ii | 6343aee | Fixed the CustomPicker placeholder localization key |
| 2026-12-28 | Cline | 2.1b-iii | 5fd0ae6 | Unified validation error key on error.mainClassMissing |
| 2026-12-29 | Cline | 2.2a | 65195ca | Inspection view-model types: CostLineView.amount union; spec rewritten to match file; B5 superseded by E3 |
| 2026-12-31 | Cline | 2.2b | 263ef05 | describeChain view-model converting GrantorRef[] to SourceChainView |
| 2027-01-02 | Copilot SDK | 2.2c | 7f5530f | buildFeatureList view-model with deterministic grouping and fixture tests |
| 2027-01-02 | Copilot SDK | 2.2d | 604236e | buildActionView view-model with cost, effect, source, and override data |

## 4. Open questions

Agent-answered (from repo):
- A1: which components currently render localized names for ids, and which helper they use.
- A2: whether Phase 1.5 `resolveDescription` exists yet (decides 2.6a/2.9 path).
- A3: existing detail/modal patterns to reuse (`CostBoard`, `index.styles` overlay).

Human-answered:
- B1: fallback rule (2.1c): C. Show a visible "No description yet" / "Sin descripción" marker for missing descriptions. Names use the prettified id (for example, `channel_divinity_turn_undead` → "Channel Divinity Turn Undead").
- B2: placement (2.4a): option 2. Open a sibling Features entry from the character sheet header, using `account-box-outline`, rather than adding a sixth tab.
- B3: strings-first or placeholder-first for [M] strings rows: strings-first.
- B4: is Phase 1.5 done before 2.6a? (default: yes; otherwise base text only until 2.9).
- B5: E3 view-model review: approve the types as written. IDs remain sufficient for the UI; the existing trail data and raw restore/cost structures stay as defined. — Superseded by E3.
- B6: E5 Features copy: English screen title "Features"; Spanish "Rasgos". Section titles are "Class", "Subclass", "Race", "Feats", "Background", "Other", etc. / "Clase", "Subclase", "Raza", "Dotes", "Trasfondo", "Otros", etc. Add the Spanish and English keys even if not every origin has a live implementation yet. "Granted By" / "Otorgado por"; sources sharing a feature are listed in sequence or separated in a list-like form. Empty state: "No features yet" / "Aún no hay rasgos". Chain connector example: "Rogue 7 — Evasion" / "Pícaro 7 — Evasión". Reuse `button.close` for the close control.
- B7: E6 recharge/cost copy: full recharge uses "Recharges on a long rest" / "Se recarga tras un descanso largo", "Recharges on a short rest" / "Se recarga tras un descanso corto", "Recharges at the start of your turn" / "Se recarga al comienzo de tu turno", "Recharges at the start of a turn" / "Se recarga al comienzo de un turno", "Recharges at the end of your turn" / "Se recarga al final de tu turno", and "Recharges at the start of the round" / "Se recarga al comienzo de la ronda". Reset uses "It resets to {value} after a long rest" / "Se vuelve {value} tras un descanso largo"; gain uses "You gain {value} uses after a long rest" / "Recuperas {value} usos tras un descanso largo". Conditions use "while your current uses are {op} {value}" / "mientras tus usos actuales sean {op} {value}". Cost lines use "Spends {n} {resource}", "Gains {n} {resource}", "Spends {min}–{max}", and "Any spell slot of level {n} or higher"; unresolved data falls back to "Depends on {…}". Add the Spanish equivalents and keep placeholders for all dynamic values.
- B8: E7 modeling badge: partial is "Partly Tracked" / "Parcialmente Modelado" in orange `#F4AE44`; descriptive is "Text Only" / "Solo texto" in muted grey `#525d7a`. Tapped explanations are "This feature is partly modeled. Some rules still need manual tracking." / "Este rasgo está parcialmente modelado. Algunas reglas aún requieren seguimiento manual." and "This feature is text only. Apply it manually." / "Este rasgo es solo texto. Se aplica manualmente."
- B9: E8 device QA: use Huawei P30 Lite as the reference; both English and Spanish must pass. Scrolling and long-list pass criteria are manual/TBD and will be judged by the human.
- B10: E9 sequencing: strings-first. Add final English and Spanish UI strings to both locale files before the matching UI implementation, rather than relying on placeholder text.

### E1–E9 Decision Record
- **E1:** C — Missing descriptions are visibly marked in the active locale, while missing names are prettified from the id. — Keep `"No description yet"` / `"Sin descripción"` as UI strings and do not hide localization gaps.
- **E2:** Approve English names for regular spell slots only — use `"Level N Spell Slot"` / `"Lv. N"` for `spell_slot_1` through `spell_slot_9`. — Do not add Pact Slots or Mystic Arcanum to this locale work; they belong in Warlock-related files.
- **E3:** Approve with changes. Views carry ids and evaluated mechanical values, including cost lines, durations, recharge rules and source chains. No localized strings. Override trails stay raw. Supersedes B5.
- **E4:** Option 2 — Open Features from the character sheet header to avoid crowding the tab bar. — Add a sibling touchable using `account-box-outline` and navigate to `/combat/[characterId]/features`.
- **E5:** Final copy above — The Features screen and detail UI need bilingual section, source, empty-state, chain, and close-button strings. — Use `ui()` keys in `en-ui.ts` and `es-ui.ts`; localize source/feature names through the existing game-content helpers.
- **E6:** Final recharge and cost templates above — Display resource and cost data as complete English/Spanish sentences. — Add integrity coverage for every supported trigger type and unknown fallback.
- **E7:** Partly Tracked / Text Only — Badges set clear automation expectations. — Use orange for partial, muted grey for descriptive, and show the approved explanation on tap.
- **E8:** Huawei P30 Lite — Both locales and the manual scrolling/long-list checklist are required for phase exit. — Record exact pass criteria as manual/TBD until the human supplies them.
- **E9:** Strings-first — Resolve final copy before implementation of the matching UI rows. — Do not leave placeholder UI strings in the completed phase.

## 5. Definition of done
- [ ] All rows DONE, tsc/lint/tests green
- [ ] No business logic in components (review `core/rules/inspection` coverage)
- [ ] All new strings exist in en and es
- [ ] Device QA passed
- [ ] Docs updated

## 6. Deviations / Findings

- Board references branch `feat/phase2-inspection-ui`; this session ran on `add-features-screen` (pre-existing). Row work proceeded on the current branch.

## 7. Manual QA checklist
- [ ] Features screen opens from the sheet and back
- [ ] Fighter 5: lists class features with correct levels
- [ ] Cleric/Life: subclass features grouped under the subclass
- [ ] Rogue 7 / Monk 7: Evasion shows "x2" and both chains
- [ ] Long-press action: description, costs, affordability correct
- [ ] Long-press resource: max/current/recharge correct
- [ ] Override applied (homebrew test feature): badge and trail visible
- [ ] Spanish locale: no missing keys visible
- [ ] Long lists scroll smoothly
