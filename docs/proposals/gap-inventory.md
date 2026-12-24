# Gap Inventory Classification

## Summary

The inventory contains **710** non-test hits. Each source occurrence is a distinct hit, identified by
`file` and `line`; repeated owner IDs at different locations are separate hits. The hit list records
collector evidence as `id`, `file`, `line`, `rawText`, and `source`; ordered rules in
[`gap-classification-rules.md`](./gap-classification-rules.md) set a cluster and `ruleId`; hits with
no rule match are `unclassified`, not forced into a category. See
[`gap-inventory-hits.json`](./gap-inventory-hits.json) for the full record.

The earlier aggregate counts (including 73 status-bound and 20 variable-cost hits) are superseded
by the hit list. Current totals below are recomputed from its first-match rule results.

| Category | Count |
|---|---:|
| Self-vs-other actor | 23 |
| Resource-value-gated passive | 0 |
| Fallback payer | 22 |
| Status-bound effect | 144 |
| Variable cost | 20 |
| Equipment dependency | 77 |
| Summon/companion | 13 |
| Roll-affecting rider | 116 |
| Missing trigger (including Recharge variant) | 50 |
| Unlimited uses | 1 |
| Spell integration | 85 |
| Other | 22 |
| Unclassified | 137 |
| **Total** | **710** |

## Scope

| Category | Decision |
|---|---|
| Self-vs-other actor | descriptive-only |
| Resource-value-gated passive | model |
| Fallback payer | descriptive-only (`costOptions`) |
| Status-bound effect | model |
| Variable cost | model |
| Equipment dependency | defer |
| Summon/companion | defer |
| Roll-affecting rider | descriptive-only |
| Missing trigger | defer |
| Unlimited uses | model |
| Spell integration | defer |
| Other | defer |
| Unclassified | human review |

## Clusters

### Self-vs-other actor

Count: 23

Examples:
- `invocation_bond_of_the_talisman` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:501`
- `invocation_gift_of_the_protectors_trigger` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:568`
- `invocation_undying_servitude` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:640`

The primitive must distinguish effects that target the acting character, another creature, allies, enemies, or unnamed targets and must also resolve who observes or triggers the effect.

### Resource-value-gated passive

Count: 0 under the current rules.

This category is a resource-value-gated passive: the existing `ModifierTemplate` or
`AdvantageTemplate.condition` must read the current resource value and enable or disable the
effect accordingly. It uses `P.resourceAtLeast(id, n)` or `E.resource(id)` comparisons; no
new primitive is required. No observed hit text currently matches this rule; review relevant
unclassified hits rather than inferring membership from feature IDs.

### Fallback payer

Count: 22

Examples:
- `eldritch_cannon_create` — `src/core/data/actions/by-subclass/artificer/artillerist-actions.ts:21`
- `universal_speech` — `src/core/data/actions/by-subclass/bard/eloquence-actions.ts:29`
- `bulwark_of_force` — `src/core/data/actions/by-subclass/fighter/psi-warrior-actions.ts:92`

These hits are alternate or variable payment paths rather than passive resource conditions.
They belong in `costOptions`, selecting a charge, spell slot, or other available payer. They
do not require a separate resource-gated-passive primitive.

### Recharge variant

Count: 9

Examples:
- `eyes_of_the_grave` — `src/core/data/actions/by-subclass/cleric/grave-actions.ts:15`
- `eyes_of_night` — `src/core/data/actions/by-subclass/cleric/twilight-actions.ts:15`
- `natural_recovery` — `src/core/data/actions/by-subclass/druid/land-actions.ts:17`

These hits describe a resource that recharges, resets, recovers, or is gained from a
short/long rest or another event. Recharge timing belongs with the Missing trigger cluster;
the resource value remains usable in passive predicates only if the remainder is a true
resource-value-gated passive.

### Status-bound effect

Count: 144

Examples:
- `invocation_tomb_of_levistus` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:470`
- `invocation_tomb_of_levistus` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:469`
- `stillness_of_mind` — `src/core/data/actions/by-class/monk-actions.ts:112`

The missing primitive applies, removes, or checks runtime modifiers and conditions such as concentration, invisibility, resistance, immunity, mark, or incapacitation.

For overlaps, classify each hit by its primary missing capability, exactly once. Keep a hit
here when it needs runtime state to be applied, removed, queried, or maintained (including
duration and termination conditions); a secondary roll effect does not make it a roll-only
gap. Assign direct roll changes with no runtime state to Roll-affecting, and item/equipment
eligibility or modification gaps to Equipment. For example, ending a condition in
`stillness_of_mind` (`src/core/data/actions/by-class/monk-actions.ts:112`) is status-bound, a
direct damage/roll response such as `deflect_missiles`
(`src/core/data/actions/by-class/monk-actions.ts:76`) is roll-affecting, and the armor
restriction on `bladesong` (`src/core/data/actions/by-subclass/wizard/bladesinging-actions.ts:18`)
is equipment-dependent. These overlap examples are not counted in multiple clusters.

### Variable cost

Count: 20

Examples:
- `invocation_eldritch_smite` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:347`
- `metamagic_twinned_spell` — `src/core/data/actions/by-class/sorcerer-metamagic-actions.ts:86`
- `arcane_recovery` — `src/core/data/actions/by-class/wizard-actions.ts:52`

The primitive represents a player-selected or level-scaled cost and must validate, charge, and scale it from a resource or dice pool.

### Equipment dependency

Count: 77

Examples:
- `invocation_armor_of_shadows` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:11`
- `sneak_attack` — `src/core/data/actions/by-class/rogue-actions.ts:36`
- `pact_of_the_blade_bind` — `src/core/data/actions/by-class/warlock-actions.ts:45`

The missing primitive gates or modifies behavior based on carried, equipped, created, proficient-with, or selected items and equipment.

The earlier prose disagreed between 80 and 83; the latter included three later Rune Knight
equipment-gating notes. Both aggregate counts are superseded by the current rule result of 77.

### Summon/companion

Count: 13

Examples:
- `invocation_investment_of_the_chain_master` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:598`
- `eldritch_cannon_create` — `src/core/data/actions/by-subclass/artificer/artillerist-actions.ts:22`
- `hound_of_ill_omen` — `src/core/data/actions/by-subclass/sorcerer/shadow-magic-actions.ts:46`

The primitive creates or upgrades a combat participant, companion, summoned creature, construct, or familiar and manages its lifetime and action.

### Roll-affecting rider

Count: 116

Examples:
- `invocation_cloak_of_flies` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:331`
- `invocation_cloak_of_flies` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:330`
- `deflect_missiles` — `src/core/data/actions/by-class/monk-actions.ts:76`

The primitive modifies, rerolls, replaces, resists, or responds to attack rolls, saves, checks, damage rolls, and other random roll outcomes.

### Missing trigger

Count: 50, including the 9-hit Recharge variant sub-bucket.

Examples:
- `action_surge` — `src/core/data/actions/by-class/fighter-actions.ts:52`
- `experimental_elixir_fabricate` — `src/core/data/actions/by-subclass/artificer/alchemist-actions.ts:9`
- `change_armor_model` — `src/core/data/actions/by-subclass/artificer/armorer-actions.ts:24`

The primitive represents an event trigger or hook, including attack, damage, initiative, rest, turn, concentration, or action-log conditions.

#### Recharge variant (sub-bucket; 9)

Examples:
- `eyes_of_the_grave` — `src/core/data/actions/by-subclass/cleric/grave-actions.ts:15`
- `eyes_of_night` — `src/core/data/actions/by-subclass/cleric/twilight-actions.ts:15`
- `natural_recovery` — `src/core/data/actions/by-subclass/druid/land-actions.ts:17`

These hits describe a resource that recharges, resets, recovers, or is gained from a
short/long rest or another event. They are part of Missing trigger, not a separate top-level
category. The resource value remains usable in passive predicates only if the remainder is a
true resource-value-gated passive.

### Unlimited uses

Count: 1

Example:
- `rage` — `src/core/data/rules/resources/barbarian-resources.ts:24`

The current rules identify the Rage hit from its `unlimited`/`Infinity` note. Earlier
aggregate assignments of other hits to this cluster are superseded; each current hit is
classified from its source text or left unclassified.

### Spell integration

Count: 85

Examples:
- `invocation_armor_of_shadows` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:12`
- `invocation_ascendant_step` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:21`
- `invocation_beast_speech` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:30`

The missing primitive links feature behavior to spell registry entries, spell lists, cantrips, ritual casting, slot-backed casting, or spell effects.

### Other

Count: 22

Examples:
- `invocation_far_scribe_send` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:533`
- `totem_eagle_dash` — `src/core/data/actions/by-subclass/barbarian/totem-warrior-actions.ts:11`
- `druid.druidic` — `src/core/data/classes/subclasses/druid/druidic.ts:7`

This explicit rule bucket includes comments matching language, choice-pool, registry, description-only, stub, or not-modeled terms.

### Unclassified

Count: 137

These are observed collector hits for which none of the current rules matches. They are retained
as distinct hits with `cluster: "unclassified"` and `ruleId: null`; they are not assigned by
aggregate count or owner ID. Examples grouped by file:

- `src/core/data/classes/Druid.ts` (16), including `ability_score_improvement` at lines 97, 135, and 159.
- `src/core/data/rules/options/warlock-options.ts` (16), including `invocation_aspect_of_the_moon` at line 296.
- `src/core/data/classes/Bard.ts` (14), including `ability_score_improvement` at lines 87, 127, and 152.

Test-source hits are excluded from this inventory; the raw collector output remains unfiltered.
