# Gap Inventory Classification

## Summary

The raw inventory contains **711** hits. Each hit appears in exactly one category below.

| Category | Count |
|---|---:|
| Self-vs-other actor | 54 |
| Resource-gated passive | 72 |
| Status-bound effect | 73 |
| Variable cost | 20 |
| Equipment dependency | 83 |
| Summon/companion | 37 |
| Roll-affecting rider | 82 |
| Missing trigger | 97 |
| Unlimited uses | 6 |
| Spell integration | 109 |
| Other | 78 |
| **Total** | **711** |

## Scope

| Category | Decision |
|---|---|
| Self-vs-other actor | descriptive-only |
| Resource-gated passive | model |
| Status-bound effect | model |
| Variable cost | model |
| Equipment dependency | defer |
| Summon/companion | defer |
| Roll-affecting rider | descriptive-only |
| Missing trigger | defer |
| Unlimited uses | model |
| Spell integration | defer |
| Other | defer |

## Clusters

### Self-vs-other actor

Count: 54

Examples:
- `invocation_bond_of_the_talisman`
- `invocation_gift_of_the_protectors_trigger`
- `invocation_undying_servitude`

The primitive must distinguish effects that target the acting character, another creature, allies, enemies, or unnamed targets and must also resolve who observes or triggers the effect.

### Resource-gated passive

Count: 72

Examples:
- `eldritch_cannon_create`
- `eyes_of_the_grave`
- `eyes_of_night`

The primitive must enable or disable passive effects, fallbacks, and recharge behavior based on the current and maximum values of character resources.

### Status-bound effect

Count: 73

Examples:
- `invocation_tomb_of_levistus`
- `stillness_of_mind`
- `bolstering_magic`

The missing primitive applies, removes, or checks runtime modifiers and conditions such as concentration, invisibility, resistance, immunity, mark, or incapacitation.

### Variable cost

Count: 20

Examples:
- `metamagic_twinned_spell`
- `experimental_elixir_create`
- `steel_defender_revive`

The primitive represents a player-selected or level-scaled cost and must validate, charge, and scale it from a resource or dice pool.

### Equipment dependency

Count: 80

Examples:
- `invocation_armor_of_shadows`
- `invocation_improved_pact_weapon`
- `pact_of_the_blade_bind`

The missing primitive gates or modifies behavior based on carried, equipped, created, proficient-with, or selected items and equipment.

### Summon/companion

Count: 37

Examples:
- `invocation_investment_of_the_chain_master`
- `pact_of_the_blade_summon`
- `eldritch_cannon_create`

The primitive creates or upgrades a combat participant, companion, summoned creature, construct, or familiar and manages its lifetime and action.

### Roll-affecting rider

Count: 82

Examples:
- `invocation_cloak_of_flies`
- `deflect_missiles`
- `dunkards_luck`

The primitive modifies, rerolls, replaces, resists, or responds to attack rolls, saves, checks, damage rolls, and other random roll outcomes.

### Missing trigger

Count: 97

Examples:
- `flurry_of_blows`
- `sneak_attack`
- `change_armor_model`

The primitive represents an event trigger or hook, including attack, damage, initiative, rest, turn, concentration, or action-log conditions.

### Unlimited uses

Count: 6

Examples:
- `experimental_elixir_fabricate`
- `bard.song_of_rest`
- `druid.dreams.hearth_of_moonlight_and_shadow`

The primitive controls rest-time recovery, reuse timing, duration, or an effect that has no fixed per-turn or per-rest charge count.

### Spell integration

Count: 109

Examples:
- `invocation_armor_of_shadows`
- `invocation_ascendant_step`
- `invocation_beast_speech`

The missing primitive links feature behavior to spell registry entries, spell lists, cantrips, ritual casting, slot-backed casting, or spell effects.

### Other

Count: 78

Examples:
- `feature-collision-detector.test`
- `invocation_far_scribe_send`
- `invocation_fiendish_vigor`

This category collects gaps that do not fit the named clusters, including authoring stubs, registry-integrity gaps, descriptive TODOs, transformations, languages, proficiencies, and miscellaneous unresolved behavior.
