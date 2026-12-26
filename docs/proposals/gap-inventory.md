# Gap Inventory Classification

## Summary

The inventory contains **634** non-test hits after adjacent `//` comment lines are merged. Each
merged comment is anchored at its first `file:line`; repeated owner IDs at different locations are
separate hits. The hit list records collector evidence as `id`, `file`, `line`, `rawText`, and
`source`; ordered rules in
[`gap-classification-rules.md`](./gap-classification-rules.md) set a cluster and `ruleId`; hits with
no rule match are `unclassified` and receive `manualTag: "deferred"` rather than a guessed rule
assignment. See
[`gap-inventory-hits.json`](./gap-inventory-hits.json) for the full record.

The earlier aggregate counts are superseded by the merged hit list. Current totals below are
recomputed from its ordered rule results.

| Category | Count |
|---|---:|
| Self-vs-other actor | 18 |
| Resource-value-gated passive | 0 |
| Fallback payer | 22 |
| Status-bound effect | 125 |
| Variable cost | 18 |
| Equipment dependency | 92 |
| Summon/companion | 12 |
| Roll-affecting rider | 52 |
| Missing trigger | 99 |
| Missing trigger / Recharge variant | 8 |
| Unlimited uses | 1 |
| Spell integration | 73 |
| Other | 20 |
| boilerplate | 30 |
| Option prerequisite | 9 |
| Override authoring | 16 |
| Senses | 3 |
| Movement modes | 6 |
| Healing/temp HP effect | 22 |
| Unclassified | 8 |
| **Total** | **634** |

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
| boilerplate | out of scope (stub) |
| Option prerequisite | data only |
| Override authoring | defer |
| Senses | model |
| Movement modes | model |
| Healing/temp HP effect | model |
| Unclassified | deferred pending manual triage |

## Clusters

### Self-vs-other actor

Count: 18

Examples:
- `invocation_bond_of_the_talisman` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:501`
- `invocation_gift_of_the_protectors_trigger` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:568`
- `infectious_inspiration` — `src/core/data/actions/by-subclass/bard/eloquence-actions.ts:37`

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

Count: 8

Examples:
- `eyes_of_the_grave` — `src/core/data/actions/by-subclass/cleric/grave-actions.ts:15`
- `eyes_of_night` — `src/core/data/actions/by-subclass/cleric/twilight-actions.ts:15`
- `natural_recovery` — `src/core/data/actions/by-subclass/druid/land-actions.ts:17`

These hits describe a resource that recharges, resets, recovers, or is gained from a
short/long rest or another event. Recharge timing belongs with the Missing trigger cluster;
the resource value remains usable in passive predicates only if the remainder is a true
resource-value-gated passive.

### Status-bound effect

Count: 125

Examples:
- `invocation_cloak_of_flies` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:330`
- `stillness_of_mind` — `src/core/data/actions/by-class/monk-actions.ts:112`

The missing primitive applies, removes, or checks runtime modifiers and conditions such as concentration, invisibility, resistance, immunity, mark, or incapacitation.

For overlaps, classify each hit by its primary missing capability, exactly once. Keep a hit
here when it needs runtime state to be applied, removed, queried, or maintained (including
duration and termination conditions); a secondary roll effect does not make it a roll-only
gap. Assign direct roll changes with no runtime state to Roll-affecting, and item/equipment
eligibility or modification gaps to Equipment. For example, ending a condition in
`stillness_of_mind` (`src/core/data/actions/by-class/monk-actions.ts:112`) is status-bound, a
direct damage/roll response such as `spirit_shield`
(`src/core/data/actions/by-subclass/barbarian/ancestral-guardian-actions.ts:29`) is roll-affecting,
and the armor restriction on `bladesong`
(`src/core/data/actions/by-subclass/wizard/bladesinging-actions.ts:18`) is equipment-dependent.
These overlap examples are not counted in multiple clusters.

### Variable cost

Count: 18

Examples:
- `invocation_eldritch_smite` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:347`
- `metamagic_twinned_spell` — `src/core/data/actions/by-class/sorcerer-metamagic-actions.ts:86`
- `arcane_recovery` — `src/core/data/actions/by-class/wizard-actions.ts:52`

The primitive represents a player-selected or level-scaled cost and must validate, charge, and scale it from a resource or dice pool.

### Equipment dependency

Count: 92

Examples:
- `sneak_attack` — `src/core/data/actions/by-class/rogue-actions.ts:36`
- `pact_of_the_blade_bind` — `src/core/data/actions/by-class/warlock-actions.ts:45`

The missing primitive gates or modifies behavior based on carried, equipped, created, proficient-with, or selected items and equipment.

The earlier prose disagreed between 80 and 83; the latter included three later Rune Knight
equipment-gating notes. Both aggregate counts are superseded by the current merged rule result of
92.

### Summon/companion

Count: 12

Examples:
- `invocation_investment_of_the_chain_master` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:598`
- `hound_of_ill_omen` — `src/core/data/actions/by-subclass/sorcerer/shadow-magic-actions.ts:46`
- `accursed_specter` — `src/core/data/actions/by-subclass/warlock/hexblade-actions.ts:43`

The primitive creates or upgrades a combat participant, companion, summoned creature, construct, or familiar and manages its lifetime and action.

### Roll-affecting rider

Count: 52

Examples:
- `metamagic_empowered_spell` — `src/core/data/actions/by-class/sorcerer-metamagic-actions.ts:33`
- `metamagic_heightened_spell` — `src/core/data/actions/by-class/sorcerer-metamagic-actions.ts:55`
- `spirit_shield` — `src/core/data/actions/by-subclass/barbarian/ancestral-guardian-actions.ts:29`

The primitive modifies, rerolls, replaces, resists, or responds to attack rolls, saves, checks, damage rolls, and other random roll outcomes.

### Missing trigger

Count: 99, plus the 8-hit Recharge variant sub-bucket (107 total including Recharge).

Examples:
- `action_surge` — `src/core/data/actions/by-class/fighter-actions.ts:52`
- `experimental_elixir_fabricate` — `src/core/data/actions/by-subclass/artificer/alchemist-actions.ts:9`
- `change_armor_model` — `src/core/data/actions/by-subclass/artificer/armorer-actions.ts:24`

The primitive represents an event trigger or hook, including attack, damage, initiative, rest, turn, concentration, or action-log conditions.

#### Recharge variant (sub-bucket; 8)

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

Count: 73

Examples:
- `invocation_ascendant_step` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:21`
- `invocation_ascendant_step` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:21`
- `invocation_beast_speech` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:30`

The missing primitive links feature behavior to spell registry entries, spell lists, cantrips, ritual casting, slot-backed casting, or spell effects.

### Other

Count: 20

Examples:
- `invocation_far_scribe_send` — `src/core/data/actions/by-class/eldritch-invocations-actions.ts:533`
- `totem_eagle_dash` — `src/core/data/actions/by-subclass/barbarian/totem-warrior-actions.ts:11`
- `druid.druidic` — `src/core/data/classes/Druid.ts:49`

This explicit rule bucket includes comments matching language, choice-pool, registry, description-only, stub, or not-modeled terms.

### boilerplate

Count: 30

These exact `resources, actions, combatRole` template stubs are out of scope (stub).

### Option prerequisite

Count: 9

These Warlock option entries require prerequisite selection data. `requires` evaluation is
already supported, so the remaining work is data authoring.

### Override authoring

Count: 16

These hits describe an override or extension of existing feature behavior.

### Senses

Count: 3

These hits require senses such as magic detection or darkvision.

### Movement modes

Count: 6

These hits need movement capabilities such as travel speed, jumping, climbing, swimming, or
flight.

### Healing/temp HP effect

Count: 22

These hits need a healing or temporary-hit-point effect type; no such effect type exists yet.

### Unclassified

Count: 8; all have the manual tag `deferred`.

These are retained with `cluster: "unclassified"`, `ruleId: null`, and
`manualTag: "deferred"` rather than forcing a category:

- `tokens_of_the_departed_capture` — `src/core/data/actions/by-subclass/rogue/phantom-actions.ts:32`
- `barbarian.relentless_rage` — `src/core/data/classes/Barbarian.ts:160`
- `second_wind` — `src/core/data/classes/Fighter.ts:71`
- `indomitable` — `src/core/data/classes/Fighter.ts:138`
- `cleric.death.bonus_proficiencies_death` — `src/core/data/classes/subclasses/cleric/death.ts:21`
- `cleric.knowledge.visions_of_the_past` — `src/core/data/classes/subclasses/cleric/knowledge.ts:72`
- `channel_divinity_radiance_of_the_dawn` — `src/core/data/classes/subclasses/cleric/light.ts:55`
- `speed` — `src/core/data/rules/modifiers/by-class/barbarian/barbarian-modifiers.ts:54`

Test-source hits are excluded from this inventory; the raw collector output remains unfiltered.

## Re-triage results

### Resource-gated passive re-triage

| Sub-bucket | Count |
|---|---:|
| Resource-value-gated passive | 0 |
| Fallback payer (`costOptions`) | 22 |
| Recharge variant (Missing trigger) | 8 |

### Status-bound effect re-triage

Each merged hit is assigned once. Entries are `id | file:line`.

#### (a) statuses and conditions already supported (10)

- `stillness_of_mind` | `src/core/data/actions/by-class/monk-actions.ts:112`
- `raging_storm_sea` | `src/core/data/actions/by-subclass/barbarian/storm-herald-actions.ts:40`
- `totemic_attunement_elk` | `src/core/data/actions/by-subclass/barbarian/totem-warrior-actions.ts:19`
- `totemic_attunement_wolf` | `src/core/data/actions/by-subclass/barbarian/totem-warrior-actions.ts:36`
- `ferocious_charger` | `src/core/data/actions/by-subclass/fighter/cavalier-actions.ts:64`
- `writhing_tide` | `src/core/data/actions/by-subclass/ranger/swarmkeeper-actions.ts:45`
- `barbarian.berserker.mindless_rage` | `src/core/data/classes/subclasses/barbarian/Berserker.ts:37`
- `beguiling_twist` | `src/core/data/classes/subclasses/ranger/fey-wanderer.ts:53`
- `ranger.gloom_stalker.umbral_sight` | `src/core/data/classes/subclasses/ranger/gloom-stalker.ts:42`
- `bolstering_magic_active` | `src/core/data/rules/statuses/by-class/barbarian/barbarian-statuses.ts:56`

#### (b) damage resistance or immunity (23)

- `dampen_elements` | `src/core/data/actions/by-subclass/cleric/nature-actions.ts:24`
- `hill_rune` | `src/core/data/actions/by-subclass/fighter/rune-knight-actions.ts:72`
- `invincible_conqueror` | `src/core/data/actions/by-subclass/paladin/conquest-actions.ts:40`
- `swarming_dispersal` | `src/core/data/actions/by-subclass/ranger/swarmkeeper-actions.ts:61`
- `elemental_affinity_resistance` | `src/core/data/actions/by-subclass/sorcerer/draconic-actions.ts:26`
- `umbral_form` | `src/core/data/actions/by-subclass/sorcerer/shadow-magic-actions.ts:69`
- `cast_heal_free` | `src/core/data/classes/subclasses/artificer/alchemist.ts:79`
- `barbarian.ancestral_guardian.ancestral_protectors` | `src/core/data/classes/subclasses/barbarian/ancestral-guardian.ts:22`
- `barbarian.storm_herald.storm_soul` | `src/core/data/classes/subclasses/barbarian/Storm-Herald.ts:31`
- `cleric.forge.soul_of_the_forge` | `src/core/data/classes/subclasses/cleric/forge.ts:59`
- `cleric.forge.saint_of_forge_and_fire` | `src/core/data/classes/subclasses/cleric/forge.ts:79`
- `cleric.peace.expansive_bond` | `src/core/data/classes/subclasses/cleric/peace.ts:85`
- `cleric.war.avatar_of_battle` | `src/core/data/classes/subclasses/cleric/war.ts:92`
- `druid.stars.full_of_stars` | `src/core/data/classes/subclasses/druid/stars.ts:66`
- `paladin.ancients.aura_of_warding` | `src/core/data/classes/subclasses/paladin/ancients.ts:48`
- `paladin.oathbreaker.supernatural_resistance` | `src/core/data/classes/subclasses/paladin/oathbreaker.ts:51`
- `paladin.redemption.emissary_of_redemption` | `src/core/data/classes/subclasses/paladin/redemption.ts:70`
- `warlock.fathomless.oceanic_soul` | `src/core/data/classes/subclasses/warlock/fathomless.ts:52`
- `elemental_gift_flight` | `src/core/data/classes/subclasses/warlock/genie.ts:50`
- `warlock.great_old_one.thought_shield` | `src/core/data/classes/subclasses/warlock/great-old-one.ts:58`
- `wizard.abjuration.spell_resistance` | `src/core/data/classes/subclasses/wizard/abjuration.ts:60`
- `totem_spirit_bear` | `src/core/data/rules/options/barbarian/totem-warrior-options.ts:9`
- `hill_rune` | `src/core/data/rules/options/fighter/rune-knight-options.ts:58`

#### (c) condition immunity (3)

- `monk.purity_of_body` | `src/core/data/classes/Monk.ts:142`
- `druid.land.natures_ward` | `src/core/data/classes/subclasses/druid/land.ts:64`
- `druid.spores.fungal_body` | `src/core/data/classes/subclasses/druid/spores.ts:81`

#### (d) marks or targets (6)

- `unwavering_mark` | `src/core/data/actions/by-subclass/fighter/cavalier-actions.ts:11`
- `hold_the_line` | `src/core/data/actions/by-subclass/fighter/cavalier-actions.ts:53`
- `glorious_defense` | `src/core/data/actions/by-subclass/paladin/glory-actions.ts:34`
- `insightful_fighting` | `src/core/data/actions/by-subclass/rogue/inquisitive-actions.ts:24`
- `hexblades_curse` | `src/core/data/actions/by-subclass/warlock/hexblade-actions.ts:26`
- `master_of_hexes` | `src/core/data/actions/by-subclass/warlock/hexblade-actions.ts:62`

#### (e) new expiry triggers (21)

- `invocation_cloak_of_flies` | `src/core/data/actions/by-class/eldritch-invocations-actions.ts:330`
- `defensive_flourish` | `src/core/data/actions/by-subclass/bard/swords-actions.ts:15`
- `mantle_of_whispers_disguise` | `src/core/data/actions/by-subclass/bard/whispers-actions.ts:49`
- `spirit_totem_summon` | `src/core/data/actions/by-subclass/druid/shepherd-actions.ts:15`
- `summon_wildfire_spirit` | `src/core/data/actions/by-subclass/druid/wildfire-actions.ts:15`
- `command_wildfire_spirit` | `src/core/data/actions/by-subclass/druid/wildfire-actions.ts:24`
- `evasive_footwork` | `src/core/data/actions/by-subclass/fighter/battle-master-actions.ts:61`
- `arms_of_the_astral_self` | `src/core/data/actions/by-subclass/monk/astral-self-actions.ts:11`
- `astral_visage` | `src/core/data/actions/by-subclass/monk/astral-self-actions.ts:26`
- `awakened_astral_self` | `src/core/data/actions/by-subclass/monk/astral-self-actions.ts:59`
- `agile_parry` | `src/core/data/actions/by-subclass/monk/kensei-actions.ts:11`
- `kensei_shot` | `src/core/data/actions/by-subclass/monk/kensei-actions.ts:20`
- `shadow_step` | `src/core/data/actions/by-subclass/monk/shadow-actions.ts:54`
- `elder_champion` | `src/core/data/actions/by-subclass/paladin/ancients-actions.ts:38`
- `avenging_angel` | `src/core/data/actions/by-subclass/paladin/vengeance-actions.ts:45`
- `misty_escape` | `src/core/data/actions/by-subclass/warlock/archfey-actions.ts:23`
- `arcane_deflection` | `src/core/data/actions/by-subclass/wizard/war-magic-actions.ts:11`
- `wild_shape` | `src/core/data/classes/Druid.ts:63`
- `frenzy_attack` | `src/core/data/classes/subclasses/barbarian/Berserker.ts:26`
- `dragon_wings_dismiss` | `src/core/data/classes/subclasses/sorcerer/draconic.ts:60`
- `create_thrall` | `src/core/data/classes/subclasses/warlock/great-old-one.ts:71`

#### (f) other (62)

- `beast_tail_reaction` | `src/core/data/actions/by-subclass/barbarian/beast-actions.ts:32`
- `raging_storm_tundra` | `src/core/data/actions/by-subclass/barbarian/storm-herald-actions.ts:48`
- `bolstering_magic` | `src/core/data/actions/by-subclass/barbarian/wild-magic-actions.ts:30`
- `channel_divinity_orders_demand` | `src/core/data/actions/by-subclass/cleric/order-actions.ts:24`
- `channel_divinity_cloak_of_shadows` | `src/core/data/actions/by-subclass/cleric/trickery-actions.ts:59`
- `channel_divinity_twilight_sanctuary` | `src/core/data/actions/by-subclass/cleric/twilight-actions.ts:39`
- `steps_of_the_night` | `src/core/data/actions/by-subclass/cleric/twilight-actions.ts:53`
- `thousand_forms` | `src/core/data/actions/by-subclass/druid/moon-actions.ts:47`
- `spreading_spores_activate` | `src/core/data/actions/by-subclass/druid/spores-actions.ts:45`
- `spreading_spores_deactivate` | `src/core/data/actions/by-subclass/druid/spores-actions.ts:55`
- `starry_form` | `src/core/data/actions/by-subclass/druid/stars-actions.ts:35`
- `bait_and_switch` | `src/core/data/actions/by-subclass/fighter/battle-master-actions.ts:204`
- `warding_maneuver` | `src/core/data/actions/by-subclass/fighter/cavalier-actions.ts:39`
- `shadow_arts_darkvision` | `src/core/data/actions/by-subclass/monk/shadow-actions.ts:27`
- `shadow_arts_pass_without_trace` | `src/core/data/actions/by-subclass/monk/shadow-actions.ts:36`
- `cloak_of_shadows` | `src/core/data/actions/by-subclass/monk/shadow-actions.ts:63`
- `holy_nimbus` | `src/core/data/actions/by-subclass/paladin/devotion-actions.ts:30`
- `channel_divinity_peerless_athlete` | `src/core/data/actions/by-subclass/paladin/glory-actions.ts:11`
- `channel_divinity_emissary_of_peace` | `src/core/data/actions/by-subclass/paladin/redemption-actions.ts:11`
- `channel_divinity_watchers_will` | `src/core/data/actions/by-subclass/paladin/watchers-actions.ts:12`
- `steady_eye` | `src/core/data/actions/by-subclass/rogue/inquisitive-actions.ts:33`
- `supreme_sneak` | `src/core/data/actions/by-subclass/rogue/thief-actions.ts:17`
- `otherworldly_wings` | `src/core/data/actions/by-subclass/sorcerer/divine-soul-actions.ts:48`
- `dragon_wings_manifest` | `src/core/data/actions/by-subclass/sorcerer/draconic-actions.ts:36`
- `dragon_wings_dismiss` | `src/core/data/actions/by-subclass/sorcerer/draconic-actions.ts:44`
- `draconic_presence` | `src/core/data/actions/by-subclass/sorcerer/draconic-actions.ts:59`
- `wind_soul_share_flight` | `src/core/data/actions/by-subclass/sorcerer/storm-actions.ts:60`
- `elemental_gift_flight` | `src/core/data/actions/by-subclass/warlock/genie-actions.ts:47`
- `the_third_eye` | `src/core/data/actions/by-subclass/wizard/divination-actions.ts:35`
- `monk.unarmored_defense_monk` | `src/core/data/classes/Monk.ts:33`
- `monk.unarmored_movement` | `src/core/data/classes/Monk.ts:62`
- `artificer.battle_smith.improved_defender` | `src/core/data/classes/subclasses/artificer/battle-smith.ts:85`
- `eyes_of_night` | `src/core/data/classes/subclasses/cleric/twilight.ts:43`
- `cleric.twilight.twilight_shroud` | `src/core/data/classes/subclasses/cleric/twilight.ts:92`
- `arms_of_the_astral_self` | `src/core/data/classes/subclasses/monk/astral-self.ts:21`
- `monk.astral_self.body_of_the_astral_self` | `src/core/data/classes/subclasses/monk/astral-self.ts:41`
- `monk.drunken_master.drunken_technique` | `src/core/data/classes/subclasses/monk/drunken-master.ts:32`
- `paladin.conquest.aura_of_conquest` | `src/core/data/classes/subclasses/paladin/conquest.ts:48`
- `paladin.devotion.purity_of_spirit` | `src/core/data/classes/subclasses/paladin/devotion.ts:59`
- `paladin.glory.aura_of_alacrity` | `src/core/data/classes/subclasses/paladin/glory.ts:48`
- `paladin.redemption.aura_of_the_guardian` | `src/core/data/classes/subclasses/paladin/redemption.ts:48`
- `paladin.watchers.aura_of_the_sentinel` | `src/core/data/classes/subclasses/paladin/watchers.ts:48`
- `ranger.fey_wanderer.otherworldly_glamour` | `src/core/data/classes/subclasses/ranger/fey-wanderer.ts:42`
- `dread_ambusher` | `src/core/data/classes/subclasses/ranger/gloom-stalker.ts:32`
- `ranger.swarmkeeper.mighty_swarm` | `src/core/data/classes/subclasses/ranger/swarmkeeper.ts:58`
- `unearthly_recovery` | `src/core/data/classes/subclasses/sorcerer/divine-soul.ts:73`
- `sorcerer.draconic_bloodline.draconic_resilience` | `src/core/data/classes/subclasses/sorcerer/draconic.ts:32`
- `draconic_presence` | `src/core/data/classes/subclasses/sorcerer/draconic.ts:71`
- `sorcerer.shadow_magic.eyes_of_the_dark` | `src/core/data/classes/subclasses/sorcerer/shadow-magic.ts:25`
- `beguiling_defenses` | `src/core/data/classes/subclasses/warlock/archfey.ts:56`
- `warlock.fathomless.gift_of_the_sea` | `src/core/data/classes/subclasses/warlock/fathomless.ts:31`
- `grasping_tentacles` | `src/core/data/classes/subclasses/warlock/fathomless.ts:74`
- `entropic_ward` | `src/core/data/classes/subclasses/warlock/great-old-one.ts:44`
- `wizard.war_magic.tactical_wit` | `src/core/data/classes/subclasses/wizard/war-magic.ts:28`
- `wizard.war_magic.durable_magic` | `src/core/data/classes/subclasses/wizard/war-magic.ts:53`
- `multiattack_defense` | `src/core/data/rules/options/ranger/hunter-options.ts:41`
- `invocation_devils_sight` | `src/core/data/rules/options/warlock-options.ts:119`
- `invocation_witch_sight` | `src/core/data/rules/options/warlock-options.ts:286`
- `invocation_cloak_of_flies` | `src/core/data/rules/options/warlock-options.ts:307`
- `invocation_gift_of_the_depths_water_breathing` | `src/core/data/rules/options/warlock-options.ts:336`
- `invocation_improved_pact_weapon` | `src/core/data/rules/options/warlock-options.ts:360`
- `invocation_eldritch_mind` | `src/core/data/rules/options/warlock-options.ts:430`
