import { sharedFeatureTemplates } from "@/core/data/features/shared";
import { FeatureTemplate } from "@/core/entities/rules/feature-template";
import { OptionTemplate } from "@/core/entities/rules/option-template";

const BARBARIAN_FEATURES: FeatureTemplate[] = [
  {
    id: "barbarian.proficiencies_barbarian",
    source: "class",
    level: 1,
    appliesTo: "primary",
    grants: [
      { type: "proficiency", nodeId: "armor.light" },
      { type: "proficiency", nodeId: "armor.medium" },
      { type: "proficiency", nodeId: "armor.shield" },
      { type: "proficiency", nodeId: "weapon.simple" },
      { type: "proficiency", nodeId: "weapon.martial" },
      { type: "proficiency", nodeId: "savingThrow.STR" },
      { type: "proficiency", nodeId: "savingThrow.CON" },
      { type: "choice", id: "barbarian_skills" },
    ],
    tags: ["proficiency"],
  },
  {
    id: "barbarian.multiclass_proficiencies_barbarian",
    source: "class",
    level: 1,
    appliesTo: "multiclass",
    grants: [
      { type: "proficiency", nodeId: "armor.shield" },
      { type: "proficiency", nodeId: "weapon.simple" },
      { type: "proficiency", nodeId: "weapon.martial" },
    ],
    tags: ["proficiency"],
  },
  {
    id: "barbarian.rage",
    source: "class",
    level: 1,
    grants: [
      { type: "action", id: "rage" },
      { type: "action", id: "end_rage" },
      { type: "resource", id: "rage" },
    ],
    tags: ["combat"],
  },
  {
    id: "barbarian.unarmored_defense",
    source: "class",
    level: 1,
    grants: [{ type: "modifier", id: "barbarian_unarmored_defense" }],
    tags: ["combat", "ac"],
  },
  {
    id: "barbarian.reckless_attack",
    source: "class",
    level: 2,
    grants: [{ type: "action", id: "reckless_attack" }],
  },
  {
    id: "barbarian.danger_sense",
    source: "class",
    level: 2,
    grants: [{ type: "advantage", id: "danger_sense_dex_saves" }],
    tags: ["combat", "advantage"],
  },
  {
    id: "barbarian.primal_path",
    source: "class",
    level: 3,
    tags: ["subclass"],
  },
  {
    id: "barbarian.fast_movement",
    source: "class",
    level: 5,
    grants: [{ type: "modifier", id: "barbarian_fast_movement" }],
    tags: ["movement"],
  },
  {
    id: "barbarian.feral_instinct",
    source: "class",
    level: 7,
    grants: [{ type: "advantage", id: "feral_instinct_initiative" }],
    tags: ["initiative", "advantage"],
  },
  {
    id: "barbarian.brutal_critical",
    source: "class",
    level: 9,
    tags: ["critical", "damage"],
  },
  {
    id: "barbarian.relentless_rage",
    source: "class",
    level: 11,
    grants: [{ type: "action", id: "relentless_rage" }],
    tags: ["last-stand"],
  },
  {
    id: "barbarian.persistent_rage",
    source: "class",
    level: 15,
    tags: ["combat"],
  },
  {
    id: "barbarian.indomitable_might",
    source: "class",
    level: 18,
    tags: ["combat", "ability-check"],
  },
  {
    id: "barbarian.primal_champion",
    source: "class",
    level: 20,
    grants: [
      { type: "modifier", id: "barbarian_primal_champion_str" },
      { type: "modifier", id: "barbarian_primal_champion_con" },
    ],
    tags: ["ability-score"],
  },
  {
    id: "barbarian.totem_warrior.spirit_seeker",
    source: "subclass",
    level: 3,
    tags: ["utility", "spellcasting"],
  },
  {
    id: "barbarian.totem_warrior.totem_spirit",
    source: "subclass",
    level: 3,
    tags: ["passive", "combat"],
    grants: [{ type: "choice", id: "totem_spirit", picks: 1 }],
  },
  {
    id: "barbarian.totem_warrior.aspect_of_the_beast",
    source: "subclass",
    level: 6,
    grants: [{ type: "choice", id: "aspect_of_the_beast", picks: 1 }],
    tags: ["passive", "exploration"],
  },
  {
    id: "barbarian.totem_warrior.spirit_walker",
    source: "subclass",
    level: 10,
    tags: ["utility", "spellcasting"],
  },
  {
    id: "barbarian.totem_warrior.totemic_attunement",
    source: "subclass",
    level: 14,
    grants: [{ type: "choice", id: "totemic_attunement", picks: 1 }],
    tags: ["passive", "combat"],
  },
  {
    id: "barbarian.wild_magic_barbarian.magic_awareness",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "magic_awareness" },
      { type: "resource", id: "magic_awareness" },
    ],
    tags: ["utility"],
  },
  {
    id: "barbarian.wild_magic_barbarian.wild_surge",
    source: "subclass",
    level: 3,
    tags: ["combat"],
  },
  {
    id: "barbarian.wild_magic_barbarian.bolstering_magic",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "bolstering_magic" },
      { type: "resource", id: "bolstering_magic" },
    ],
    tags: ["support", "utility"],
  },
  {
    id: "barbarian.wild_magic_barbarian.unstable_backlash",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "unstable_backlash" }],
    tags: ["reaction", "combat"],
  },
  {
    id: "barbarian.wild_magic_barbarian.controlled_surge",
    source: "subclass",
    level: 14,
    tags: ["passive"],
  },
  {
    id: "barbarian.zealot.divine_fury",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "divine_fury" },
      { type: "resource", id: "divine_fury" },
    ],
    tags: ["combat"],
  },
  {
    id: "barbarian.zealot.warrior_of_the_gods",
    source: "subclass",
    level: 3,
    tags: ["passive"],
  },
  {
    id: "barbarian.zealot.fanatical_focus",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "fanatical_focus" },
      { type: "resource", id: "fanatical_focus" },
    ],
    tags: ["defense"],
  },
  {
    id: "barbarian.zealot.zealous_presence",
    source: "subclass",
    level: 10,
    grants: [
      { type: "action", id: "zealous_presence" },
      { type: "resource", id: "zealous_presence" },
    ],
    tags: ["support", "combat"],
  },
  {
    id: "barbarian.zealot.rage_beyond_death",
    source: "subclass",
    level: 14,
    tags: ["passive", "combat", "last-stand"],
  },
  {
    id: "barbarian.ancestral_guardian.ancestral_protectors",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "ancestral_protectors" },
      { type: "resource", id: "ancestral_protectors" },
    ],
    tags: ["combat", "debuff"],
  },
  {
    id: "barbarian.ancestral_guardian.spirit_shield",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "spirit_shield" }],
    tags: ["reaction", "defense"],
  },
  {
    id: "barbarian.ancestral_guardian.consult_the_spirits",
    source: "subclass",
    level: 10,
    grants: [
      { type: "action", id: "consult_the_spirits_augury" },
      { type: "action", id: "consult_the_spirits_clairvoyance" },
      { type: "resource", id: "consult_the_spirits" },
    ],
    tags: ["utility", "spellcasting"],
  },
  {
    id: "barbarian.ancestral_guardian.vengeful_ancestors",
    source: "subclass",
    level: 14,
    tags: ["combat", "reaction"],
  },
  {
    id: "barbarian.beast.form_of_the_beast",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "beast_form_bite" },
      { type: "action", id: "beast_form_claws" },
      { type: "action", id: "beast_form_tail" },
    ],
    tags: ["combat"],
  },
  {
    id: "barbarian.beast.bestial_soul",
    source: "subclass",
    level: 6,
    grants: [{ type: "choice", id: "bestial_soul_movement", picks: 1 }],
    tags: ["passive", "combat"],
  },
  {
    id: "barbarian.beast.infectious_fury",
    source: "subclass",
    level: 10,
    grants: [
      { type: "action", id: "infectious_fury" },
      { type: "resource", id: "infectious_fury" },
    ],
    tags: ["combat", "debuff"],
  },
  {
    id: "barbarian.beast.call_the_hunt",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "call_the_hunt" },
      { type: "resource", id: "call_the_hunt" },
    ],
    tags: ["support", "combat"],
  },
  {
    id: "barbarian.berserker.frenzy",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "frenzy_start" },
      { type: "action", id: "frenzy_attack" },
    ],
    tags: ["combat"],
  },
  {
    id: "barbarian.berserker.mindless_rage",
    source: "subclass",
    level: 6,
    tags: ["passive", "defense"],
  },
  {
    id: "barbarian.berserker.intimidating_presence",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "intimidating_presence" }],
    tags: ["action", "debuff"],
  },
  {
    id: "barbarian.berserker.retaliation",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "retaliation" }],
    tags: ["reaction", "combat"],
  },
  {
    id: "barbarian.storm_herald.storm_aura",
    source: "subclass",
    level: 3,
    grants: [{ type: "choice", id: "storm_aura_environment", picks: 1 }],
    tags: ["combat", "build-choice"],
  },
  {
    id: "barbarian.storm_herald.storm_soul",
    source: "subclass",
    level: 6,
    tags: ["passive", "defense"],
  },
  {
    id: "barbarian.storm_herald.shielding_storm",
    source: "subclass",
    level: 10,
    tags: ["passive", "defense"],
  },
  {
    id: "barbarian.storm_herald.raging_storm",
    source: "subclass",
    level: 14,
    tags: ["combat"],
  },
];

const BARD_FEATURES: FeatureTemplate[] = [
  {
    id: "bard.bardic_inspiration",
    source: "class",
    level: 1,
    grants: [
      { type: "action", id: "bardic_inspiration" },
      { type: "resource", id: "bardic_inspiration" },
    ],
    tags: ["resource", "support"],
  },
  {
    id: "bard.spellcasting_bard",
    source: "class",
    level: 1,
  },
  {
    id: "bard.jack_of_all_trades",
    source: "class",
    level: 2,
    tags: ["passive", "ability-checks"],
  },
  {
    id: "bard.song_of_rest",
    source: "class",
    level: 2,
  },
  {
    id: "bard.bard_college",
    source: "class",
    level: 3,
    tags: ["subclass"],
  },
  {
    id: "bard.expertise",
    source: "class",
    level: 3,
    tags: [],
  },
  {
    id: "bard.bardic_versatility",
    source: "class",
    level: 4,
    tags: [],
  },
  {
    id: "bard.font_of_inspiration",
    source: "class",
    level: 5,
  },
  {
    id: "bard.countercharm",
    source: "class",
    level: 6,
    grants: [{ type: "action", id: "countercharm" }],
    tags: ["action", "defense"],
  },
  {
    id: "bard.bard_college_feature",
    source: "class",
    level: 6,
    tags: ["subclass"],
  },
  {
    id: "bard.magical_secrets",
    source: "class",
    level: 10,
    tags: [],
  },
  {
    id: "bard.superior-inspiration",
    source: "class",
    level: 20,
    tags: ["resource", "combat"],
  },
  {
    id: "bard.lore.cutting_words",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "cutting_words" }],
    tags: [],
  },
  {
    id: "bard.lore.extra_proficiencies",
    source: "subclass",
    level: 3,
    tags: ["subclass", "skill", "proficiency"],
  },
  {
    id: "bard.lore.additional_magical_secrets",
    source: "subclass",
    level: 6,
    tags: [],
  },
  {
    id: "bard.lore.peerless_skill",
    source: "subclass",
    level: 14,
    tags: [],
  },
  {
    id: "bard.valor.combat_inspiration",
    source: "subclass",
    level: 3,
    tags: ["subclass"],
  },
  {
    id: "bard.valor.extra_proficiencies",
    source: "subclass",
    level: 3,
    tags: ["subclass", "skill", "proficiency"],
  },
  {
    id: "bard.valor.battle_magic",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "battle_magic" }],
    tags: [],
  },
  {
    id: "bard.glamour.mantle_of_inspiration",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "mantle_of_inspiration" }],
    tags: [],
  },
  {
    id: "bard.glamour.enthralling_performance",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "enthralling_performance" },
      { type: "resource", id: "enthralling_performance" },
    ],
    tags: [],
  },
  {
    id: "bard.glamour.mantle_of_majesty",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "mantle_of_majesty" },
      { type: "resource", id: "mantle_of_majesty" },
    ],
    tags: [],
  },
  {
    id: "bard.glamour.unbreakable_majesty",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "unbreakable_majesty" },
      { type: "resource", id: "unbreakable_majesty" },
    ],
    tags: [],
  },
  {
    id: "bard.swords.bonus_proficiencies_swords",
    source: "subclass",
    level: 3,
    tags: ["build-choice"],
  },
  {
    id: "bard.swords.fighting_style",
    source: "subclass",
    level: 3,
    tags: ["build-choice"],
  },
  {
    id: "bard.swords.blade_flourish",
    source: "subclass",
    level: 3,
    tags: ["build-choice"],
  },
  {
    id: "bard.swords.masters_flourish",
    source: "subclass",
    level: 14,
    tags: [],
  },
  {
    id: "bard.whispers.psychic_blades",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "psychic_blades" }],
    tags: ["combat", "damage"],
  },
  {
    id: "bard.whispers.words_of_terror",
    source: "subclass",
    level: 3,
    grants: [{ type: "resource", id: "words_of_terror" }],
    tags: ["deception"],
  },
  {
    id: "bard.whispers.mantle_of_whispers",
    source: "subclass",
    level: 6,
    grants: [
      { type: "resource", id: "mantle_of_whispers_capture_shadow" },
      { type: "action", id: "mantle_of_whispers_capture_shadow" },
      { type: "resource", id: "mantle_of_whispers_disguise" },
      { type: "action", id: "mantle_of_whispers_disguise" },
    ],
    tags: ["roleplay", "deception"],
  },
  {
    id: "bard.whispers.shadow_lore",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "shadow_lore" },
      { type: "resource", id: "shadow_lore" },
    ],
    tags: ["deception"],
  },
  {
    id: "bard.creation.mote_of_potential",
    source: "subclass",
    level: 3,
    tags: [],
  },
  {
    id: "bard.creation.performance_of_creation",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "performance_of_creation" },
      { type: "resource", id: "performance_of_creation" },
    ],
    tags: [],
  },
  {
    id: "bard.creation.animating_performance",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "animating_performance" },
      { type: "resource", id: "animating_performance" },
    ],
    tags: [],
  },
  {
    id: "bard.creation.creative_crescendo",
    source: "subclass",
    level: 14,
    tags: [],
  },
  {
    id: "bard.eloquence.silver_tongue",
    source: "subclass",
    level: 3,
    tags: ["passive", "social"],
  },
  {
    id: "bard.eloquence.unsettling_words",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "unsettling_words" }],
    tags: ["combat", "debuff"],
  },
  {
    id: "bard.eloquence.unfailing_inspiration",
    source: "subclass",
    level: 6,
    tags: ["passive", "utility"],
  },
  {
    id: "bard.eloquence.universal_speech",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "universal_speech" },
      { type: "resource", id: "universal_speech" },
    ],
    tags: [],
  },
  {
    id: "bard.eloquence.infectious_inspiration",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "infectious_inspiration" },
      { type: "resource", id: "infectious_inspiration" },
    ],
    tags: ["utility"],
  },
];

const CLERIC_FEATURES: FeatureTemplate[] = [
  {
    id: "cleric.spellcasting_cleric",
    source: "class",
    level: 1,
    tags: ["spellcasting"],
  },
  {
    id: "cleric.divine_domain",
    source: "class",
    level: 1,
    tags: ["subclass"],
  },
  {
    id: "cleric.channel_divinity",
    source: "class",
    level: 2,
    grants: [{ type: "resource", id: "channel_divinity" }],
    tags: ["resource"],
  },
  {
    id: "cleric.channel_divinity_turn_undead",
    source: "class",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_turn_undead" }],
    tags: ["action", "control"],
  },
  {
    id: "cleric.channel_divinity_harness_divine_power",
    source: "class",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_harness_divine_power" }],
    tags: ["spell-slots"],
  },
  {
    id: "cleric.divine_domain_feature",
    source: "class",
    level: 2,
    tags: ["subclass"],
  },
  {
    id: "cleric.cantrip_versatility",
    source: "class",
    level: 4,
    tags: ["spellcasting"],
  },
  {
    id: "cleric.destroy_undead",
    source: "class",
    level: 5,
    tags: ["control"],
  },
  {
    id: "cleric.divine_intervention",
    source: "class",
    level: 10,
    tags: ["special"],
  },

  {
    id: "cleric.death.bonus_proficiencies_death",
    source: "subclass",
    level: 1,
    tags: [],
  },
  { id: "cleric.death.reaper", source: "subclass", level: 1, tags: [] },
  {
    id: "cleric.death.channel_divinity_touch_of_death",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_touch_of_death" }],
    tags: [],
  },
  {
    id: "cleric.death.inescapable_destruction",
    source: "subclass",
    level: 6,
    tags: [],
  },
  { id: "cleric.death.divine_strike", source: "subclass", level: 8, tags: [] },
  {
    id: "cleric.death.improved_reaper",
    source: "subclass",
    level: 17,
    tags: [],
  },

  {
    id: "cleric.forge.bonus_proficiencies_forge",
    source: "subclass",
    level: 1,
    tags: ["tool", "proficiency", "armor"],
  },
  {
    id: "cleric.forge.domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.forge.blessing_of_the_forge",
    source: "subclass",
    level: 1,
    tags: ["ritual", "support"],
  },
  {
    id: "cleric.forge.channel_divinity_artisans_blessing",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_artisans_blessing" }],
    tags: ["utility"],
  },
  {
    id: "cleric.forge.soul_of_the_forge",
    source: "subclass",
    level: 6,
    tags: ["defense"],
  },
  {
    id: "cleric.forge.divine_strike",
    source: "subclass",
    level: 8,
    tags: ["damage"],
  },
  {
    id: "cleric.forge.saint_of_forge_and_fire",
    source: "subclass",
    level: 17,
    tags: ["defense"],
  },

  {
    id: "cleric.grave.circle_of_mortality",
    source: "subclass",
    level: 1,
    tags: ["spells", "healing"],
  },
  {
    id: "cleric.grave.eyes_of_the_grave",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "eyes_of_the_grave" },
      { type: "resource", id: "eyes_of_the_grave" },
    ],
    tags: ["utility", "senses"],
  },
  {
    id: "cleric.grave.channel_divinity_path_to_the_grave",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_path_to_the_grave" }],
    tags: ["debuff", "vulnerability"],
  },
  {
    id: "cleric.grave.sentinel_at_deaths_door",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "sentinel_at_deaths_door" },
      { type: "resource", id: "sentinel_at_deaths_door" },
    ],
    tags: ["support", "defense", "critical"],
  },
  {
    id: "cleric.grave.keeper_of_souls",
    source: "subclass",
    level: 17,
    tags: ["healing"],
  },

  {
    id: "cleric.knowledge.knowledge_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.knowledge.blessings_of_knowledge",
    source: "subclass",
    level: 1,
    tags: ["languages", "skill", "proficiency"],
  },
  {
    id: "cleric.knowledge.channel_divinity_knowledge_of_the_ages",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_knowledge_of_the_ages" }],
    tags: ["skill", "proficiency", "tool"],
  },
  {
    id: "cleric.knowledge.channel_divinity_read_thoughts",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "channel_divinity_read_thoughts" }],
    tags: ["combat", "social"],
  },
  {
    id: "cleric.knowledge.visions_of_the_past",
    source: "subclass",
    level: 17,
    tags: [],
  },

  {
    id: "cleric.life.bonus_proficiencies_life",
    source: "subclass",
    level: 1,
    tags: ["armor", "proficiency"],
  },
  {
    id: "cleric.life.life_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.life.disciple_of_life",
    source: "subclass",
    level: 1,
    tags: ["healing", "skill", "proficiency"],
  },
  {
    id: "cleric.life.channel_divinity_preserve_life",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_preserve_life" }],
    tags: ["healing"],
  },
  {
    id: "cleric.life.blessed_healer",
    source: "subclass",
    level: 6,
    tags: ["healing", "self-sustain"],
  },
  {
    id: "cleric.life.divine_strike",
    source: "subclass",
    level: 8,
    tags: ["damage"],
  },
  {
    id: "cleric.life.supreme_healing",
    source: "subclass",
    level: 17,
    tags: ["healing"],
  },

  {
    id: "cleric.light.light_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.light.bonus_cantrip",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.light.warding_flare",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "warding_flare" },
      { type: "resource", id: "warding_flare" },
    ],
    tags: ["reaction", "defense"],
  },
  {
    id: "cleric.light.channel_divinity_radiance_of_the_dawn",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_radiance_of_the_dawn" }],
    tags: ["action"],
  },
  {
    id: "cleric.light.improved_flare",
    source: "subclass",
    level: 6,
    tags: ["combat", "defense"],
  },
  {
    id: "cleric.light.corona_of_light",
    source: "subclass",
    level: 17,
    grants: [{ type: "action", id: "corona_of_light" }],
    tags: [],
  },

  {
    id: "cleric.nature.acolyte_of_nature",
    source: "subclass",
    level: 1,
    tags: ["proficiency", "skill", "spells"],
  },
  {
    id: "cleric.nature.bonus_proficiencies_nature",
    source: "subclass",
    level: 1,
    tags: ["proficiency", "armor"],
  },
  {
    id: "cleric.nature.nature_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.nature.channel_divinity_charm_animals_and_plants",
    source: "subclass",
    level: 2,
    grants: [
      { type: "action", id: "channel_divinity_charm_animals_and_plants" },
    ],
    tags: [],
  },
  {
    id: "cleric.nature.dampen_elements",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "dampen_elements" }],
    tags: [],
  },
  { id: "cleric.nature.divine_strike", source: "subclass", level: 8, tags: [] },
  {
    id: "cleric.nature.master_of_nature",
    source: "subclass",
    level: 17,
    grants: [{ type: "action", id: "master_of_nature" }],
    tags: [],
  },

  {
    id: "cleric.order.order_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.order.bonus_proficiencies_order",
    source: "subclass",
    level: 1,
    tags: ["skill", "proficiency", "armor"],
  },
  {
    id: "cleric.order.voice_of_authority",
    source: "subclass",
    level: 1,
    grants: [{ type: "action", id: "voice_of_authority" }],
    tags: ["combat", "support"],
  },
  {
    id: "cleric.order.channel_divinity_orders_demand",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_orders_demand" }],
    tags: ["combat", "crowd-control", "charm"],
  },
  {
    id: "cleric.order.embodiment_of_the_law",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "embodiment_of_the_law" },
      { type: "resource", id: "embodiment_of_the_law" },
    ],
    tags: ["combat", "action-economy"],
  },
  { id: "cleric.order.divine_strike", source: "subclass", level: 8, tags: [] },
  {
    id: "cleric.order.orders_wrath",
    source: "subclass",
    level: 17,
    tags: ["passive", "damage"],
  },

  {
    id: "cleric.peace.peace_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.peace.emboldening_bond",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "emboldening_bond" },
      { type: "resource", id: "emboldening_bond" },
    ],
    tags: [
      "support",
      "throw-bonus",
      "attack-throw",
      "skill-check",
      "saving-throw",
    ],
  },
  {
    id: "cleric.peace.implement_of_peace",
    source: "subclass",
    level: 1,
    tags: ["skill", "proficiency"],
  },
  {
    id: "cleric.peace.channel_divinity_balm_of_peace",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_balm_of_peace" }],
    tags: ["healing", "movement"],
  },
  {
    id: "cleric.peace.protective_bond",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "protective_bond" }],
    tags: ["defense", "damage-redirection"],
  },
  {
    id: "cleric.peace.expansive_bond",
    source: "subclass",
    level: 17,
    tags: [],
  },

  {
    id: "cleric.tempest.bonus_proficiencies_tempest",
    source: "subclass",
    level: 1,
    tags: ["armor", "weapon", "proficiency"],
  },
  {
    id: "cleric.tempest.wrath_of_the_storm",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "wrath_of_the_storm" },
      { type: "resource", id: "wrath_of_the_storm" },
    ],
    tags: ["reaction", "damage"],
  },
  {
    id: "cleric.tempest.tempest_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.tempest.channel_divinity_destructive_wrath",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_destructive_wrath" }],
    tags: ["damage"],
  },
  {
    id: "cleric.tempest.thunderbolt_strike",
    source: "subclass",
    level: 6,
    tags: ["damage", "movement"],
  },
  {
    id: "cleric.tempest.divine_strike",
    source: "subclass",
    level: 8,
    tags: ["damage"],
  },
  {
    id: "cleric.tempest.stormborn",
    source: "subclass",
    level: 17,
    tags: ["movement"],
  },

  {
    id: "cleric.trickery.trickery_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.trickery.blessing_of_the_trickster",
    source: "subclass",
    level: 1,
    grants: [{ type: "action", id: "blessing_of_the_trickster" }],
    tags: ["support", "utility"],
  },
  {
    id: "cleric.trickery.channel_divinity_invoke_duplicity",
    source: "subclass",
    level: 2,
    grants: [
      { type: "action", id: "channel_divinity_invoke_duplicity" },
      { type: "action", id: "channel_divinity_invoke_duplicity" },
    ],
    tags: ["illusion", "utility"],
  },
  {
    id: "cleric.trickery.channel_divinity_cloak_of_shadows",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "channel_divinity_cloak_of_shadows" }],
    tags: ["stealth", "defense"],
  },
  {
    id: "cleric.trickery.divine_strike",
    source: "subclass",
    level: 8,
    tags: ["damage"],
  },
  {
    id: "cleric.trickery.improved_duplicity",
    source: "subclass",
    level: 17,
    tags: ["illusion", "utility"],
  },

  {
    id: "cleric.twilight.bonus_proficiencies_twilight",
    source: "subclass",
    level: 1,
    tags: ["armor", "weapon", "proficiency"],
  },
  {
    id: "cleric.twilight.domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.twilight.eyes_of_night",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "eyes_of_night" },
      { type: "resource", id: "eyes_of_night" },
    ],
    tags: ["utility", "support"],
  },
  {
    id: "cleric.twilight.vigilant_blessing",
    source: "subclass",
    level: 1,
    grants: [{ type: "action", id: "vigilant_blessing" }],
    tags: ["support"],
  },
  {
    id: "cleric.twilight.channel_divinity_twilight_sanctuary",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_twilight_sanctuary" }],
    tags: ["support", "defense"],
  },
  {
    id: "cleric.twilight.steps_of_night",
    source: "subclass",
    level: 6,
    grants: [{ type: "resource", id: "steps_of_the_night" }],
    tags: ["movement"],
  },
  {
    id: "cleric.twilight.divine_strike",
    source: "subclass",
    level: 8,
    tags: ["damage"],
  },
  {
    id: "cleric.twilight.twilight_shroud",
    source: "subclass",
    level: 17,
    tags: ["defense"],
  },

  {
    id: "cleric.war.bonus_proficiencies_war",
    source: "subclass",
    level: 1,
    tags: ["armor", "proficiency", "weapon"],
  },
  {
    id: "cleric.war.war_domain_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "cleric.war.war_priest",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "war_priest" },
      { type: "resource", id: "war_priest" },
    ],
    tags: ["combat"],
  },
  {
    id: "cleric.war.channel_divinity_guided_strike",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "channel_divinity_guided_strike" }],
    tags: ["combat"],
  },
  {
    id: "cleric.war.channel_divinity_war_gods_blessing",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "channel_divinity_war_gods_blessing" }],
    tags: ["reaction", "support"],
  },
  {
    id: "cleric.war.divine_strike",
    source: "subclass",
    level: 8,
    tags: ["damage"],
  },
  {
    id: "cleric.war.avatar_of_battle",
    source: "subclass",
    level: 17,
    tags: ["defense"],
  },
];

const DRUID_FEATURES: FeatureTemplate[] = [
  {
    id: "druid.spellcasting_druid",
    source: "class",
    level: 1,
    tags: ["spellcasting"],
  },
  {
    id: "druid.druidic",
    source: "class",
    level: 1,
    tags: ["utility", "roleplay"],
  },
  {
    id: "druid.wild_shape",
    source: "class",
    level: 2,
    grants: [
      { type: "action", id: "wild_shape" },
      { type: "resource", id: "wild_shape" },
    ],
    tags: ["resource", "transformation"],
  },
  {
    id: "druid.druid_circle",
    source: "class",
    level: 2,
    tags: ["subclass"],
  },
  {
    id: "druid.wild_companion",
    source: "class",
    level: 2,
    tags: [],
  },
  {
    id: "druid.wild_shape_improvement",
    source: "class",
    level: 4,
    tags: ["transformation"],
  },
  {
    id: "druid.cantrip_versatility",
    source: "class",
    level: 4,
    tags: [],
  },
  {
    id: "druid.druid_circle_feature",
    source: "class",
    level: 6,
    tags: ["subclass"],
  },
  {
    id: "druid.timeless_body",
    source: "class",
    level: 18,
    tags: [],
  },
  {
    id: "druid.beast_spells",
    source: "class",
    level: 18,
    tags: [],
  },
  {
    id: "druid.archdruid",
    source: "class",
    level: 20,
    tags: [],
  },

  {
    id: "druid.dreams.balm_of_the_summer_court",
    source: "subclass",
    level: 2,
    grants: [
      { type: "action", id: "balm_of_the_summer_court" },
      { type: "resource", id: "balm_of_the_summer_court" },
    ],
    tags: ["healing", "support"],
  },
  {
    id: "druid.dreams.hearth_of_moonlight_and_shadow",
    source: "subclass",
    level: 6,
    tags: ["utility", "passive"],
  },
  {
    id: "druid.dreams.hidden_paths",
    source: "subclass",
    level: 10,
    grants: [
      { type: "resource", id: "hidden_paths" },
      { type: "action", id: "hidden_paths_self" },
      { type: "action", id: "hidden_paths_other" },
    ],
    tags: ["movement", "support"],
  },
  {
    id: "druid.dreams.walker_in_dreams",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "walker_in_dreams" },
      { type: "resource", id: "walker_in_dreams" },
    ],
    tags: ["spellcasting", "utility"],
  },

  {
    id: "druid.land.bonus_cantrip",
    source: "subclass",
    level: 2,
    tags: ["spells"],
  },
  {
    id: "druid.land.natural_recovery",
    source: "subclass",
    level: 2,
    grants: [
      { type: "action", id: "natural_recovery" },
      { type: "resource", id: "natural_recovery" },
    ],
    tags: ["spellcasting", "resource"],
  },
  {
    id: "druid.land.circle_spells_land",
    source: "subclass",
    level: 3,
    tags: ["spells", "build-choice"],
  },
  {
    id: "druid.land.lands_stride",
    source: "subclass",
    level: 6,
    tags: ["movement", "defense"],
  },
  {
    id: "druid.land.natures_ward",
    source: "subclass",
    level: 10,
    tags: ["defense"],
  },
  {
    id: "druid.land.natures_sanctuary",
    source: "subclass",
    level: 14,
    tags: ["defense"],
  },

  {
    id: "druid.moon.combat_wild_shape",
    source: "subclass",
    level: 2,
    grants: [
      { type: "action", id: "combat_wild_shape_heal" },
      { type: "action", id: "combat_wild_shape_transform" },
    ],
    tags: ["combat", "transformation"],
  },
  {
    id: "druid.moon.circle_forms",
    source: "subclass",
    level: 2,
    tags: ["transformation"],
  },
  {
    id: "druid.moon.primal_strike",
    source: "subclass",
    level: 6,
    tags: ["damage", "passive"],
  },
  {
    id: "druid.moon.elemental_wild_shape",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "elemental_wild_shape" }],
    tags: ["transformation"],
  },
  {
    id: "druid.moon.thousand_forms",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "thousand_forms" }],
    tags: ["spellcasting", "utility"],
  },

  {
    id: "druid.shepherd.speech_of_the_woods",
    source: "subclass",
    level: 2,
    tags: ["utility", "roleplay", "language"],
  },
  {
    id: "druid.shepherd.spirit_totem",
    source: "subclass",
    level: 2,
    grants: [
      { type: "resource", id: "spirit_totem" },
      { type: "action", id: "spirit_totem_summon" },
      { type: "action", id: "spirit_totem_move" },
    ],
    tags: ["support", "build-choice"],
  },
  {
    id: "druid.shepherd.mighty_summoner",
    source: "subclass",
    level: 6,
    tags: ["summoning", "passive"],
  },
  {
    id: "druid.shepherd.guardian_spirit",
    source: "subclass",
    level: 10,
    tags: ["summoning", "healing"],
  },
  {
    id: "druid.shepherd.faithful_summons",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "faithful_summons" },
      { type: "resource", id: "faithful_summons" },
    ],
    tags: ["summoning", "defense"],
  },

  {
    id: "druid.spores.circle_spells_spores",
    source: "subclass",
    level: 2,
    tags: ["spells"],
  },
  {
    id: "druid.spores.halo_of_spores",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "halo_of_spores" }],
    tags: ["damage", "reaction"],
  },
  {
    id: "druid.spores.symbiotic_entity",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "symbiotic_entity" }],
    tags: ["combat", "transformation"],
  },
  {
    id: "druid.spores.fungal_infestation",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "fungal_infestation" },
      { type: "resource", id: "fungal_infestation" },
    ],
    tags: ["reaction", "summoning"],
  },
  {
    id: "druid.spores.spreading_spores",
    source: "subclass",
    level: 10,
    grants: [
      { type: "action", id: "spreading_spores_activate" },
      { type: "action", id: "spreading_spores_deactivate" },
    ],
    tags: ["damage", "build-choice"],
  },
  {
    id: "druid.spores.fungal_body",
    source: "subclass",
    level: 14,
    tags: ["defense", "passive", "critical", "conditions"],
  },

  {
    id: "druid.stars.star_map",
    source: "subclass",
    level: 2,
    grants: [
      { type: "action", id: "star_map_guiding_bolt" },
      { type: "resource", id: "star_map_guiding_bolt" },
    ],
    tags: ["utility", "spellcasting", "spells"],
  },
  {
    id: "druid.stars.starry_form",
    source: "subclass",
    level: 2,
    grants: [{ type: "action", id: "starry_form" }],
    tags: ["transformation", "build-choice"],
  },
  {
    id: "druid.stars.cosmic_omen",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "cosmic_omen" },
      { type: "resource", id: "cosmic_omen" },
    ],
    tags: ["reaction", "support", "debuff"],
  },
  {
    id: "druid.stars.twinkling_constellations",
    source: "subclass",
    level: 10,
    tags: ["transformation", "passive"],
  },
  {
    id: "druid.stars.full_of_stars",
    source: "subclass",
    level: 14,
    tags: ["defense", "passive"],
  },

  {
    id: "druid.wildfire.circle_spells_wildfire",
    source: "subclass",
    level: 2,
    tags: ["spells"],
  },
  {
    id: "druid.wildfire.summon_wildfire_spirit",
    source: "subclass",
    level: 2,
    grants: [
      { type: "action", id: "summon_wildfire_spirit" },
      { type: "action", id: "command_wildfire_spirit" },
    ],
    tags: ["summoning", "build-choice"],
  },
  {
    id: "druid.wildfire.enhanced_bond",
    source: "subclass",
    level: 6,
    tags: ["damage", "healing", "passive"],
  },
  {
    id: "druid.wildfire.cauterizing_flames",
    source: "subclass",
    level: 10,
    grants: [
      { type: "action", id: "cauterizing_flames" },
      { type: "resource", id: "cauterizing_flames" },
    ],
    tags: ["healing", "damage", "reaction"],
  },
  {
    id: "druid.wildfire.blazing_revival",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "blazing_revival" },
      { type: "resource", id: "blazing_revival" },
    ],
    tags: ["healing", "defense"],
  },
];

const FIGHTER_FEATURES: FeatureTemplate[] = [
  {
    id: "fighter.proficiencies_fighter",
    source: "class",
    level: 1,
    grants: [
      { type: "proficiency", nodeId: "armor.light" },
      { type: "proficiency", nodeId: "armor.medium" },
      { type: "proficiency", nodeId: "armor.heavy" },
      { type: "proficiency", nodeId: "armor.shield" },
      { type: "proficiency", nodeId: "weapon.simple" },
      { type: "proficiency", nodeId: "weapon.martial" },
      { type: "proficiency", nodeId: "tool.thievesTools" },
      { type: "proficiency", nodeId: "savingThrow.STR" },
      { type: "proficiency", nodeId: "savingThrow.CON" },
    ],
    tags: ["proficiency"],
  },
  {
    id: "fighter.fighting_style_fighter",
    source: "class",
    level: 1,
    grants: [{ type: "choice", id: "fighting_style_fighter", picks: 1 }],
    tags: ["build-choice"],
  },
  {
    id: "fighter.second_wind",
    source: "class",
    level: 1,
    grants: [
      { type: "resource", id: "second_wind" },
      { type: "action", id: "second_wind" },
    ],
    tags: ["combat", "healing", "self-sustain"],
  },
  {
    id: "fighter.action_surge",
    source: "class",
    level: 2,
    grants: [
      { type: "resource", id: "action_surge" },
      { type: "action", id: "action_surge" },
    ],
    tags: ["combat"],
  },
  {
    id: "fighter.martial_archetype",
    source: "class",
    level: 3,
    tags: ["subclass"],
  },
  {
    id: "fighter.extra_attack_fighter",
    source: "class",
    level: 5,
    tags: ["combat", "extra-attack"],
  },
  {
    id: "fighter.indomitable",
    source: "class",
    level: 9,
    grants: [
      { type: "resource", id: "indomitable" },
      { type: "action", id: "indomitable" },
    ],
    tags: [],
  },
  {
    id: "fighter.champion.improved_critical",
    source: "subclass",
    level: 3,
    tags: ["critical"],
  },
  {
    id: "fighter.champion.remarkable_athlete",
    source: "subclass",
    level: 7,
    tags: ["skill", "ability-check"],
  },
  {
    id: "fighter.champion.additional_fighting_style",
    source: "subclass",
    level: 10,
    grants: [],
    tags: [],
  },
  {
    id: "fighter.champion.superior_critical",
    source: "subclass",
    level: 15,
    tags: ["critical"],
  },
  {
    id: "fighter.champion.survivor",
    source: "subclass",
    level: 18,
    tags: ["healing", "self-sustain"],
  },
  {
    id: "fighter.battle_master.combat_superiority",
    source: "subclass",
    level: 3,
    grants: [
      { type: "choice", id: "maneuvers", picks: 3 },
      { type: "resource", id: "superiority_dice" },
    ],
    tags: ["combat"],
  },
  {
    id: "fighter.battle_master.student_of_war",
    source: "subclass",
    level: 3,
    tags: ["proficiency", "tool"],
  },
  {
    id: "fighter.battle_master.know_your_enemy",
    source: "subclass",
    level: 7,
    grants: [{ type: "action", id: "know_your_enemy" }],
    tags: ["utility"],
  },
  {
    id: "fighter.battle_master.relentless",
    source: "subclass",
    level: 15,
    tags: ["combat"],
  },
  {
    id: "fighter.eldritch_knight.spellcasting",
    source: "subclass",
    level: 3,
    tags: ["spellcasting"],
  },
  {
    id: "fighter.eldritch_knight.weapon_bond",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "weapon_bond" }],
    tags: [],
  },
  {
    id: "fighter.eldritch_knight.war_magic",
    source: "subclass",
    level: 7,
    grants: [{ type: "action", id: "war_magic" }],
    tags: [],
  },
  {
    id: "fighter.eldritch_knight.eldritch_strike",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "eldritch_strike" }],
    tags: [],
  },
  {
    id: "fighter.eldritch_knight.arcane_charge",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "arcane_charge" }],
    tags: [],
  },
  {
    id: "fighter.eldritch_knight.improved_war_magic",
    source: "subclass",
    level: 18,
    grants: [{ type: "action", id: "improved_war_magic" }],
    tags: [],
  },
  {
    id: "fighter.arcane_archer.arcane_archer_lore",
    source: "subclass",
    level: 3,
    tags: ["skill", "proficiency", "spellcasting"],
  },
  {
    id: "fighter.arcane_archer.arcane_shot",
    source: "subclass",
    level: 3,
    grants: [
      { type: "resource", id: "arcane_shot" },
      { type: "choice", id: "arcane_shots_known", picks: 2 },
    ],
    tags: ["combat", "build-choice"],
  },
  {
    id: "fighter.arcane_archer.curving_shot",
    source: "subclass",
    level: 7,
    grants: [{ type: "action", id: "curving_shot" }],
    tags: ["combat", "utility"],
  },
  {
    id: "fighter.arcane_archer.magic_arrow",
    source: "subclass",
    level: 7,
    tags: ["combat"],
  },
  {
    id: "fighter.arcane_archer.ever_ready_shot",
    source: "subclass",
    level: 15,
    tags: ["resource"],
  },
  {
    id: "fighter.cavalier.bonus_proficiency_cavalier",
    source: "subclass",
    level: 3,
    tags: ["skill", "proficiency", "language"],
  },
  {
    id: "fighter.cavalier.born_to_the_saddle",
    source: "subclass",
    level: 3,
    tags: ["mount", "movement"],
  },
  {
    id: "fighter.cavalier.unwavering_mark",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "unwavering_mark" },
      { type: "action", id: "unwavering_mark_retaliate" },
    ],
    tags: ["combat", "tank", "debuff"],
  },
  {
    id: "fighter.cavalier.warding_maneuver",
    source: "subclass",
    level: 7,
    grants: [
      { type: "action", id: "warding_maneuver" },
      { type: "resource", id: "warding_maneuver" },
    ],
    tags: ["reaction", "defense", "damage-reduction"],
  },
  {
    id: "fighter.cavalier.hold_the_line",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "hold_the_line" }],
    tags: ["reaction", "combat", "control"],
  },
  {
    id: "fighter.cavalier.ferocious_charger",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "ferocious_charger" }],
    tags: ["combat", "control"],
  },
  {
    id: "fighter.cavalier.vigilant_defender",
    source: "subclass",
    level: 18,
    grants: [{ type: "action", id: "vigilant_defender" }],
    tags: ["reaction"],
  },
  {
    id: "fighter.samurai.bonus_proficiency_samurai",
    source: "subclass",
    level: 3,
    tags: ["skill", "proficiency", "language"],
  },
  {
    id: "fighter.samurai.fighting_spirit",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "fighting_spirit" },
      { type: "resource", id: "fighting_spirit" },
    ],
    tags: ["combat", "temporary-hit-points", "advantage"],
  },
  {
    id: "fighter.samurai.elegant_courtier",
    source: "subclass",
    level: 7,
    tags: ["skill", "roleplay"],
  },
  {
    id: "fighter.samurai.tireless_spirit",
    source: "subclass",
    level: 10,
    tags: [],
  },
  {
    id: "fighter.samurai.rapid_strike",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "rapid_strike" }],
    tags: ["combat", "build-choice"],
  },
  {
    id: "fighter.samurai.strength_before_death",
    source: "subclass",
    level: 18,
    grants: [
      { type: "action", id: "strength_before_death" },
      { type: "resource", id: "strength_before_death" },
    ],
    tags: ["defense", "last-stand"],
  },
  {
    id: "fighter.psi_warrior.psionic_power",
    source: "subclass",
    level: 3,
    grants: [
      { type: "resource", id: "psionic_dice" },
      { type: "resource", id: "psionic_recovery" },
      { type: "action", id: "psionic_recovery" },
      { type: "action", id: "protective_field" },
      { type: "action", id: "psionic_strike" },
      { type: "resource", id: "telekinetic_movement" },
      { type: "action", id: "telekinetic_movement" },
    ],
    tags: ["combat"],
  },
  {
    id: "fighter.psi_warrior.telekinetic_adept",
    source: "subclass",
    level: 7,
    grants: [
      { type: "resource", id: "psi_powered_leap" },
      { type: "action", id: "psi_powered_leap" },
      { type: "action", id: "telekinetic_thrust" },
    ],
    tags: [],
  },
  {
    id: "fighter.psi_warrior.guarded_mind",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "guarded_mind" }],
    tags: [],
  },
  {
    id: "fighter.psi_warrior.bulwark_of_force",
    source: "subclass",
    level: 15,
    grants: [
      { type: "resource", id: "bulwark_of_force" },
      { type: "action", id: "bulwark_of_force" },
    ],
    tags: [],
  },
  {
    id: "fighter.psi_warrior.telekinetic_master",
    source: "subclass",
    level: 18,
    grants: [
      { type: "resource", id: "telekinetic_master" },
      { type: "action", id: "telekinetic_master_telekinesis" },
      { type: "action", id: "telekinetic_master_attack" },
    ],
    tags: [],
  },
  {
    id: "fighter.rune_knight.bonus_proficiencies_rune_knight",
    source: "subclass",
    level: 3,
    tags: ["tools", "proficiency", "language"],
    grants: [
      { type: "proficiency", nodeId: "tool.smithsTools" },
      {
        type: "language",
        nodeId: "language.giant",
        modes: ["speak", "readWrite", "understand"],
      },
    ],
  },
  {
    id: "fighter.rune_knight.rune_carver",
    source: "subclass",
    level: 3,
    grants: [{ type: "choice", id: "rune_knight_runes", picks: 2 }],
    tags: ["build-choice", "utility"],
  },
  {
    id: "fighter.rune_knight.giants_might",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "giants_might" },
      { type: "resource", id: "giants_might" },
    ],
    tags: ["combat", "buff", "bonus-action"],
  },
  {
    id: "fighter.rune_knight.runic_shield",
    source: "subclass",
    level: 7,
    grants: [
      { type: "action", id: "runic_shield" },
      { type: "resource", id: "runic_shield" },
    ],
    tags: ["reaction", "defense"],
  },
  {
    id: "fighter.rune_knight.great_stature",
    source: "subclass",
    level: 10,
    tags: ["passive", "combat"],
  },
  {
    id: "fighter.rune_knight.master_of_runes",
    source: "subclass",
    level: 15,
    tags: ["passive", "resource"],
  },
  {
    id: "fighter.rune_knight.runic_juggernaut",
    source: "subclass",
    level: 18,
    tags: ["damage"],
  },
];

const MONK_FEATURES: FeatureTemplate[] = [
  {
    id: "monk.unarmored_defense_monk",
    source: "class",
    level: 1,
    tags: ["passive", "defense"],
  },
  {
    id: "monk.martial_arts",
    source: "class",
    level: 1,
    tags: ["combat"],
  },
  {
    id: "monk.ki",
    source: "class",
    level: 2,
    grants: [
      { type: "resource", id: "ki_points" },
      { type: "action", id: "flurry_of_blows" },
      { type: "action", id: "patient_defense" },
      { type: "action", id: "step_of_the_wind" },
    ],
    tags: ["resource"],
  },
  {
    id: "monk.unarmored_movement",
    source: "class",
    level: 2,
    tags: ["movement"],
  },
  {
    id: "monk.monastic_tradition",
    source: "class",
    level: 3,
    tags: ["subclass"],
  },
  {
    id: "monk.deflect_missiles",
    source: "class",
    level: 3,
    grants: [{ type: "action", id: "deflect_missiles" }],
    tags: ["reaction", "combat"],
  },
  {
    id: "monk.slow_fall",
    source: "class",
    level: 4,
    grants: [{ type: "action", id: "slow_fall" }],
    tags: ["reaction"],
  },
  {
    id: "monk.stunning_strike",
    source: "class",
    level: 5,
    grants: [{ type: "action", id: "stunning_strike" }],
    tags: ["combat", "debuff"],
  },
  {
    id: "monk.ki_empowered_strikes",
    source: "class",
    level: 6,
    tags: ["combat", "passive"],
  },
  {
    id: "monk.stillness_of_mind",
    source: "class",
    level: 7,
    grants: [{ type: "action", id: "stillness_of_mind" }],
    tags: ["action"],
  },
  {
    id: "monk.purity_of_body",
    source: "class",
    level: 10,
    tags: ["passive", "defense"],
  },
  {
    id: "monk.tongue_of_the_sun_and_moon",
    source: "class",
    level: 13,
    tags: ["utility", "roleplay"],
  },
  {
    id: "monk.diamond_soul",
    source: "class",
    level: 14,
    grants: [{ type: "action", id: "diamond_soul" }],
    tags: ["defense"],
  },
  {
    id: "monk.timeless_body_monk",
    source: "class",
    level: 15,
    tags: ["passive"],
  },
  {
    id: "monk.empty_body",
    source: "class",
    level: 18,
    grants: [
      { type: "action", id: "empty_body_invisibility" },
      { type: "action", id: "empty_body_astral_projection" },
    ],
    tags: ["resource"],
  },
  {
    id: "monk.perfect_self",
    source: "class",
    level: 20,
    tags: ["resource"],
  },
  {
    id: "monk.astral_self.arms_of_the_astral_self",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "arms_of_the_astral_self" }],
    tags: ["combat", "transformation"],
  },
  {
    id: "monk.astral_self.visage_of_the_astral_self",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "astral_visage" }],
    tags: ["exploration", "combat", "senses"],
  },
  {
    id: "monk.astral_self.body_of_the_astral_self",
    source: "subclass",
    level: 11,
    grants: [{ type: "action", id: "deflect_energy" }],
    tags: ["passive", "defense"],
  },
  {
    id: "monk.astral_self.awakened_astral_self",
    source: "subclass",
    level: 17,
    grants: [{ type: "action", id: "awakened_astral_self" }],
    tags: ["combat", "transformation", "buff", "bonus-action"],
  },
  {
    id: "monk.drunken_master.bonus_proficiencies_drunken_master",
    source: "subclass",
    level: 3,
    tags: ["skill", "proficiency", "tool"],
  },
  {
    id: "monk.drunken_master.drunken_technique",
    source: "subclass",
    level: 3,
    tags: ["passive", "movement", "combat"],
  },
  {
    id: "monk.drunken_master.tipsy_sway",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "redirect_attack" }],
    tags: ["movement", "utility"],
  },
  {
    id: "monk.drunken_master.drunkards_luck",
    source: "subclass",
    level: 11,
    grants: [{ type: "action", id: "dunkards_luck" }],
    tags: ["passive", "resource"],
  },
  {
    id: "monk.drunken_master.intoxicated_frenzy",
    source: "subclass",
    level: 17,
    tags: ["passive", "combat"],
  },
  {
    id: "monk.four_elements.disciple_of_the_elements",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "elemental_attunement" },
      { type: "choice", id: "four_elements_disciplines", picks: 1 },
    ],
    tags: ["spellcasting", "build-choice"],
  },
  {
    id: "monk.kensei.path_of_the_kensei",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "agile_parry" },
      { type: "action", id: "kensei_shot" },
    ],
    tags: ["build-choice", "proficiency", "tools", "weapon"],
  },
  {
    id: "monk.kensei.one_with_the_blade",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "deft_strike" }],
    tags: ["combat", "damage", "magic"],
  },
  {
    id: "monk.kensei.sharpen_the_blade",
    source: "subclass",
    level: 11,
    grants: [{ type: "action", id: "sharpen_the_blade" }],
    tags: ["combat", "buff", "bonus-action"],
  },
  {
    id: "monk.kensei.unerring_accuracy",
    source: "subclass",
    level: 17,
    grants: [{ type: "action", id: "unerring_accuracy" }],
    tags: ["combat", "reroll"],
  },
  {
    id: "monk.mercy.implements_of_mercy",
    source: "subclass",
    level: 3,
    tags: ["proficiency", "tool", "skill"],
  },
  {
    id: "monk.mercy.hand_of_healing",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "hand_of_healing" }],
    tags: ["healing"],
  },
  {
    id: "monk.mercy.hand_of_harm",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "hand_of_harm" }],
    tags: ["combat", "damage"],
  },
  {
    id: "monk.mercy.physicians_touch",
    source: "subclass",
    level: 6,
    tags: ["healing", "debuff", "combat"],
  },
  {
    id: "monk.mercy.flurry_of_healing_and_harm",
    source: "subclass",
    level: 11,
    tags: ["healing", "combat", "passive", "resistance"],
  },
  {
    id: "monk.mercy.hand_of_ultimate_mercy",
    source: "subclass",
    level: 17,
    grants: [
      { type: "action", id: "hand_of_ultimate_mercy" },
      { type: "resource", id: "hand_of_ultimate_mercy" },
    ],
    tags: ["healing", "revival"],
  },
  {
    id: "monk.open_hand.open_hand_technique",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "open_hand_technique" }],
    tags: ["combat", "debuff"],
  },
  {
    id: "monk.open_hand.wholeness_of_body",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "wholeness_of_body" },
      { type: "resource", id: "wholeness_of_body" },
    ],
    tags: ["healing", "self-sustain", "resource"],
  },
  {
    id: "monk.open_hand.tranquility",
    source: "subclass",
    level: 11,
    tags: ["passive", "defense"],
  },
  {
    id: "monk.open_hand.quivering_palm",
    source: "subclass",
    level: 17,
    grants: [
      { type: "action", id: "quivering_palm_mark" },
      { type: "action", id: "quivering_palm_trigger" },
    ],
    tags: ["combat"],
  },
  {
    id: "monk.shadow.shadow_arts",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "shadow_arts_minor_illusion" },
      { type: "action", id: "shadow_arts_darkness" },
      { type: "action", id: "shadow_arts_darkvision" },
      { type: "action", id: "shadow_arts_pass_without_trace" },
      { type: "action", id: "shadow_arts_silence" },
    ],
    tags: ["spellcasting", "utility", "stealth"],
  },
  {
    id: "monk.shadow.shadow_step",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "shadow_step" }],
    tags: ["movement", "stealth"],
  },
  {
    id: "monk.shadow.cloak_of_shadows",
    source: "subclass",
    level: 11,
    grants: [{ type: "action", id: "cloak_of_shadows" }],
    tags: ["stealth", "defense"],
  },
  {
    id: "monk.shadow.opportunist",
    source: "subclass",
    level: 17,
    grants: [{ type: "action", id: "opportunist" }],
    tags: ["reaction", "combat"],
  },
  {
    id: "monk.sun_soul.radiant_sun_bolt",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "radiant_sun_bolt" },
      { type: "action", id: "radiant_sun_burst" },
    ],
    tags: ["combat", "damage", "ranged"],
  },
  {
    id: "monk.sun_soul.searing_arc_strike",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "searing_arc_strike" }],
    tags: ["combat", "damage", "aoe", "bonus-action"],
  },
  {
    id: "monk.sun_soul.searing_sunburst",
    source: "subclass",
    level: 11,
    grants: [{ type: "action", id: "searing_sunburst" }],
    tags: ["combat", "damage", "aoe", "saving-throw"],
  },
  {
    id: "monk.sun_soul.sun_shield",
    source: "subclass",
    level: 17,
    grants: [
      { type: "action", id: "sun_shield_switch_aura" },
      { type: "action", id: "sun_shield_retaliate" },
    ],
    tags: ["passive", "aura", "reaction", "damage"],
  },
];

const PALADIN_FEATURES: FeatureTemplate[] = [
  {
    id: "paladin.divine_sense",
    source: "class",
    level: 1,
    grants: [
      { type: "action", id: "divine_sense" },
      { type: "resource", id: "divine_sense" },
    ],
    tags: ["senses"],
  },
  {
    id: "paladin.lay_on_hands",
    source: "class",
    level: 1,
    grants: [
      { type: "action", id: "lay_on_hands" },
      { type: "resource", id: "lay_on_hands" },
    ],
    tags: ["healing", "cleansing"],
  },
  {
    id: "paladin.fighting_style_paladin",
    source: "class",
    level: 2,
    grants: [{ type: "choice", id: "fighting_style_paladin", picks: 1 }],
    tags: ["build-choice"],
  },
  {
    id: "paladin.spellcasting_paladin",
    source: "class",
    level: 2,
    tags: ["spellcasting"],
  },
  {
    id: "paladin.divine_smite",
    source: "class",
    level: 2,
    grants: [{ type: "action", id: "divine_smite" }],
    tags: ["combat", "damage"],
  },
  {
    id: "paladin.divine_health",
    source: "class",
    level: 3,
    tags: ["inmunity", "disease"],
  },
  {
    id: "paladin.sacred_oath",
    source: "class",
    level: 3,
    grants: [{ type: "resource", id: "channel_divinity" }],
    tags: ["subclass"],
  },
  {
    id: "paladin.aura_of_protection",
    source: "class",
    level: 6,
    tags: ["saving-throw", "bonus"],
  },
  {
    id: "paladin.aura_of_courage",
    source: "class",
    level: 10,
    tags: ["inmunity", "frightened"],
  },
  {
    id: "paladin.improved_divine_smite",
    source: "class",
    level: 11,
    grants: [{ type: "action", id: "improved_divine_smite" }],
    tags: ["damage"],
  },
  {
    id: "paladin.cleansing_touch",
    source: "class",
    level: 14,
    grants: [
      { type: "action", id: "cleansing_touch" },
      { type: "resource", id: "cleansing_touch" },
    ],
    tags: ["cleansing"],
  },
  {
    id: "paladin.sacred_oath_feature_paladin",
    source: "class",
    level: 15,
    tags: ["subclass"],
  },

  {
    id: "paladin.ancients.tenets_of_the_ancients",
    source: "subclass",
    level: 3,
    tags: [],
  },
  {
    id: "paladin.ancients.oath_spells_ancients",
    source: "subclass",
    level: 3,
    tags: [],
  },
  {
    id: "paladin.ancients.channel_divinity",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "channel_divinity_nature_wrath" },
      { type: "action", id: "channel_divinity_turn_the_faithless" },
    ],
    tags: [],
  },
  {
    id: "paladin.ancients.aura_of_warding",
    source: "subclass",
    level: 7,
    tags: [],
  },
  {
    id: "paladin.ancients.undying_sentinel",
    source: "subclass",
    level: 15,
    grants: [
      { type: "resource", id: "undying_sentinel" },
      { type: "action", id: "undying_sentinel" },
    ],
    tags: [],
  },
  {
    id: "paladin.ancients.elder_champion",
    source: "subclass",
    level: 20,
    grants: [
      { type: "resource", id: "elder_champion" },
      { type: "action", id: "elder_champion" },
    ],
    tags: [],
  },

  {
    id: "paladin.conquest.tenets_of_conquest",
    source: "subclass",
    level: 3,
    tags: ["flavour"],
  },
  {
    id: "paladin.conquest.oath_spells_conquest",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "paladin.conquest.channel_divinity_conquest",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "channel_divinity_conquering_presence" },
      { type: "action", id: "channel_divinity_guided_strike" },
    ],
    tags: [],
  },
  {
    id: "paladin.conquest.aura_of_conquest",
    source: "subclass",
    level: 7,
    tags: [],
  },
  {
    id: "paladin.conquest.scornful_rebuke",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "scornful_rebuke" }],
    tags: [],
  },
  {
    id: "paladin.conquest.invincible_conqueror",
    source: "subclass",
    level: 20,
    grants: [{ type: "action", id: "invincible_conqueror" }],
    tags: [],
  },

  {
    id: "paladin.devotion.tenets_of_devotion",
    source: "subclass",
    level: 3,
    tags: ["flavour"],
  },
  {
    id: "paladin.devotion.oath_spells_devotion",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "paladin.devotion.channel_divinity_devotion",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "channel_divinity_sacred_weapon" },
      { type: "action", id: "channel_divinity_turn_the_unholy" },
    ],
    tags: ["combat", "buff"],
  },
  {
    id: "paladin.devotion.aura_of_devotion",
    source: "subclass",
    level: 7,
    tags: ["aura", "inmunity", "charmed"],
  },
  {
    id: "paladin.devotion.purity_of_spirit",
    source: "subclass",
    level: 15,
    tags: ["defense"],
  },
  {
    id: "paladin.devotion.holy_nimbus",
    source: "subclass",
    level: 20,
    grants: [
      { type: "resource", id: "holy_nimbus" },
      { type: "action", id: "holy_nimbus" },
    ],
    tags: ["combat", "damage", "aura"],
  },

  {
    id: "paladin.glory.tenets_of_glory",
    source: "subclass",
    level: 3,
    tags: ["flavour"],
  },
  {
    id: "paladin.glory.oath_spells_glory",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "paladin.glory.channel_divinity_glory",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "channel_divinity_peerless_athlete" },
      { type: "action", id: "channel_divinity_inspiring_smite" },
    ],
    tags: [],
  },
  {
    id: "paladin.glory.aura_of_alacrity",
    source: "subclass",
    level: 7,
    tags: [],
  },
  {
    id: "paladin.glory.glorious_defense",
    source: "subclass",
    level: 15,
    grants: [
      { type: "resource", id: "glorious_defense" },
      { type: "action", id: "glorious_defense" },
    ],
    tags: [],
  },
  {
    id: "paladin.glory.living_legend",
    source: "subclass",
    level: 20,
    grants: [
      { type: "resource", id: "living_legend" },
      { type: "action", id: "living_legend" },
      { type: "action", id: "living_legend_precise_attack" },
      { type: "action", id: "living_legend_resilient" },
    ],
    tags: [],
  },

  {
    id: "paladin.oathbreaker.oath_spells_oathbreaker",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "paladin.oathbreaker.channel_divinity_oathbreaker",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "channel_divinity_control_undead" },
      { type: "action", id: "channel_divinity_dreadful_aspect" },
    ],
    tags: [],
  },
  {
    id: "paladin.oathbreaker.aura_of_hate",
    source: "subclass",
    level: 7,
    tags: [],
  },
  {
    id: "paladin.oathbreaker.supernatural_resistance",
    source: "subclass",
    level: 15,
    tags: [],
  },
  {
    id: "paladin.oathbreaker.dread_lord",
    source: "subclass",
    level: 20,
    grants: [
      { type: "resource", id: "dread_lord" },
      { type: "action", id: "dread_lord" },
    ],
    tags: [],
  },

  {
    id: "paladin.redemption.tenets_of_redemption",
    source: "subclass",
    level: 3,
    tags: ["flavour"],
  },
  {
    id: "paladin.redemption.oath_spells_redemption",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "paladin.redemption.channel_divinity_redemption",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "channel_divinity_emissary_of_peace" },
      { type: "action", id: "channel_divinity_rebuke_the_violent" },
    ],
    tags: [],
  },
  {
    id: "paladin.redemption.aura_of_the_guardian",
    source: "subclass",
    level: 7,
    tags: [],
  },
  {
    id: "paladin.redemption.protective_spirit",
    source: "subclass",
    level: 15,
    tags: ["healing", "self-sustain"],
  },
  {
    id: "paladin.redemption.emissary_of_redemption",
    source: "subclass",
    level: 20,
    grants: [],
    tags: [],
  },

  {
    id: "paladin.vengeance.tenets_of_vengeance",
    source: "subclass",
    level: 3,
    tags: ["flavour"],
  },
  {
    id: "paladin.vengeance.oath_spells_vengeance",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "paladin.vengeance.channel_divinity_vengeance",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "channel_divinity_abjure_enemy" },
      { type: "action", id: "channel_divinity_vow_of_enmity" },
    ],
    tags: ["combat", "control", "buff"],
  },
  {
    id: "paladin.vengeance.relentless_avenger",
    source: "subclass",
    level: 7,
    tags: ["passive", "combat", "movement"],
  },
  {
    id: "paladin.vengeance.soul_of_vengeance",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "soul_of_vengeance" }],
    tags: ["combat", "reaction"],
  },
  {
    id: "paladin.vengeance.avenging_angel",
    source: "subclass",
    level: 20,
    grants: [
      { type: "resource", id: "avenging_angel" },
      { type: "action", id: "avenging_angel" },
    ],
    tags: ["combat", "transformation", "buff", "movement"],
  },

  {
    id: "paladin.watchers.tenets_of_watchers",
    source: "subclass",
    level: 3,
    tags: ["flavour"],
  },
  {
    id: "paladin.watchers.oath_spells_watchers",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "paladin.watchers.channel_divinity_watchers",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "channel_divinity_watchers_will" },
      { type: "action", id: "channel_divinity_abjure_the_extraplanar" },
    ],
    tags: ["combat", "support", "control"],
  },
  {
    id: "paladin.watchers.aura_of_the_sentinel",
    source: "subclass",
    level: 7,
    tags: ["aura", "support", "initiative"],
  },
  {
    id: "paladin.watchers.vigilant_rebuke",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "vigilant_rebuke" }],
    tags: ["combat", "support", "reaction"],
  },
  {
    id: "paladin.watchers.mortal_bulwark",
    source: "subclass",
    level: 20,
    grants: [
      { type: "action", id: "mortal_bulwark" },
      { type: "resource", id: "mortal_bulwark" },
    ],
    tags: ["combat", "transformation", "damage", "movement"],
  },
];

const RANGER_FEATURES: FeatureTemplate[] = [
  {
    id: "ranger.favored_enemy",
    source: "class",
    level: 1,
    tags: [],
  },
  {
    id: "ranger.natural_explorer",
    source: "class",
    level: 1,
    tags: [],
  },
  {
    id: "ranger.fighting_style_ranger",
    source: "class",
    level: 2,
    grants: [{ type: "choice", id: "fighting_style_ranger", picks: 1 }],
    tags: [],
  },
  {
    id: "ranger.spellcasting_ranger",
    source: "class",
    level: 2,
    tags: ["spellcasting"],
  },
  {
    id: "ranger.ranger_archetype",
    source: "class",
    level: 3,
    tags: ["subclass"],
  },
  {
    id: "ranger.primeval_awareness",
    source: "class",
    level: 3,
    grants: [{ type: "action", id: "primeval_awareness" }],
    tags: [],
  },
  {
    id: "ranger.lands_stride",
    source: "class",
    level: 8,
    tags: [],
  },
  {
    id: "ranger.hide_in_plain_sight",
    source: "class",
    level: 10,
    grants: [{ type: "action", id: "hide_in_plain_sight" }],
    tags: [],
  },
  {
    id: "ranger.vanish",
    source: "class",
    level: 14,
    grants: [{ type: "action", id: "hide" }],
    tags: [],
  },
  {
    id: "ranger.feral_senses",
    source: "class",
    level: 18,
    tags: [],
  },
  {
    id: "ranger.foe_slayer",
    source: "class",
    level: 20,
    grants: [{ type: "resource", id: "foe_slayer" }],
    tags: [],
  },
  {
    id: "ranger.beast_master.rangers_companion",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "command_beast" }],
    tags: ["summoning", "companion"],
  },
  {
    id: "ranger.beast_master.exceptional_training",
    source: "subclass",
    level: 7,
    grants: [{ type: "action", id: "exceptional_training" }],
    tags: ["companion", "action-economy"],
  },
  {
    id: "ranger.beast_master.bestial_fury",
    source: "subclass",
    level: 11,
    tags: ["companion", "combat"],
  },
  {
    id: "ranger.beast_master.share_spells",
    source: "subclass",
    level: 15,
    tags: ["companion", "spellcasting"],
  },
  {
    id: "ranger.hunter.hunters_prey",
    source: "subclass",
    level: 3,
    grants: [{ type: "choice", id: "hunters_prey", picks: 1 }],
    tags: ["build-choice", "combat"],
  },
  {
    id: "ranger.hunter.defensive_tactics",
    source: "subclass",
    level: 7,
    grants: [{ type: "choice", id: "defensive_tactics", picks: 1 }],
    tags: ["build-choice", "defense", "passive"],
  },
  {
    id: "ranger.hunter.multiattack",
    source: "subclass",
    level: 11,
    grants: [{ type: "choice", id: "multiattack", picks: 1 }],
    tags: ["build-choice", "combat"],
  },
  {
    id: "ranger.hunter.superior_hunters_defense",
    source: "subclass",
    level: 15,
    grants: [{ type: "choice", id: "superior_hunters_defense", picks: 1 }],
    tags: ["build-choice", "defense"],
  },
  {
    id: "ranger.gloom_stalker.gloom_stalker_magic",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "ranger.gloom_stalker.dread_ambusher",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "dread_ambusher" }],
    tags: ["combat", "initiative", "movement"],
  },
  {
    id: "ranger.gloom_stalker.umbral_sight",
    source: "subclass",
    level: 3,
    tags: ["senses", "stealth"],
  },
  {
    id: "ranger.gloom_stalker.iron_mind",
    source: "subclass",
    level: 7,
    tags: ["proficiency"],
  },
  {
    id: "ranger.gloom_stalker.stalkers_flurry",
    source: "subclass",
    level: 11,
    grants: [
      { type: "resource", id: "stalkers_flurry" },
      { type: "action", id: "stalkers_flurry" },
    ],
    tags: ["combat"],
  },
  {
    id: "ranger.gloom_stalker.shadowy_dodge",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "shadowy_dodge" }],
    tags: ["defense", "reaction"],
  },
  {
    id: "ranger.horizon_walker.horizon_walker_magic",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "ranger.horizon_walker.detect_portal",
    source: "subclass",
    level: 3,
    grants: [
      { type: "resource", id: "detect_portal" },
      { type: "action", id: "detect_portal" },
    ],
    tags: ["utility", "senses"],
  },
  {
    id: "ranger.horizon_walker.planar_warrior",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "planar_warrior" }],
    tags: ["combat", "damage", "buff"],
  },
  {
    id: "ranger.horizon_walker.ethereal_step",
    source: "subclass",
    level: 7,
    grants: [
      { type: "resource", id: "ethereal_step" },
      { type: "action", id: "ethereal_step" },
    ],
    tags: ["utility", "movement", "spells"],
  },
  {
    id: "ranger.horizon_walker.distant_strike",
    source: "subclass",
    level: 11,
    grants: [{ type: "action", id: "distant_strike" }],
    tags: ["passive", "combat", "movement"],
  },
  {
    id: "ranger.horizon_walker.spectral_defense",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "spectral_defense" }],
    tags: ["defense", "reaction", "resistance"],
  },
  {
    id: "ranger.monster_slayer.monster_slayer_magic",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "ranger.monster_slayer.hunters_sense",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "hunters_sense" },
      { type: "resource", id: "hunters_sense" },
    ],
    tags: ["utility", "senses"],
  },
  {
    id: "ranger.monster_slayer.slayers_prey",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "slayers_prey" }],
    tags: ["combat", "damage", "buff"],
  },
  {
    id: "ranger.monster_slayer.supernatural_defense",
    source: "subclass",
    level: 7,
    grants: [{ type: "action", id: "supernatural_defense" }],
    tags: ["passive", "defense"],
  },
  {
    id: "ranger.monster_slayer.magic_users_nemesis",
    source: "subclass",
    level: 11,
    grants: [
      { type: "action", id: "magic_users_nemesis" },
      { type: "resource", id: "magic_users_nemesis" },
    ],
    tags: ["control", "reaction"],
  },
  {
    id: "ranger.monster_slayer.slayers_counter",
    source: "subclass",
    level: 15,
    grants: [{ type: "action", id: "slayers_counter" }],
    tags: ["combat", "reaction"],
  },
  {
    id: "ranger.fey_wanderer.dreadful_strikes",
    source: "subclass",
    level: 3,
    grants: [
      { type: "resource", id: "dreadful_strikes" },
      { type: "action", id: "dreadful_strikes" },
    ],
    tags: ["combat", "damage"],
  },
  {
    id: "ranger.fey_wanderer.fey_wanderer_magic",
    source: "subclass",
    level: 3,
    tags: ["spells", "roleplay"],
  },
  {
    id: "ranger.fey_wanderer.otherworldly_glamour",
    source: "subclass",
    level: 3,
    grants: [],
    tags: ["skill", "proficiency", "bonus"],
  },
  {
    id: "ranger.fey_wanderer.beguiling_twist",
    source: "subclass",
    level: 7,
    grants: [{ type: "action", id: "beguiling_twist" }],
    tags: ["combat", "control", "reaction"],
  },
  {
    id: "ranger.fey_wanderer.fey_reinforcements",
    source: "subclass",
    level: 11,
    grants: [
      { type: "action", id: "fey_reinforcements" },
      { type: "resource", id: "fey_reinforcements" },
    ],
    tags: ["spells", "summoning"],
  },
  {
    id: "ranger.fey_wanderer.misty_wanderer",
    source: "subclass",
    level: 15,
    grants: [
      { type: "action", id: "misty_wanderer" },
      { type: "resource", id: "misty_wanderer" },
    ],
    tags: ["spells", "movement"],
  },
  {
    id: "ranger.swarmkeeper.gathered_swarm",
    source: "subclass",
    level: 3,
    grants: [
      { type: "resource", id: "gathered_swarm" },
      { type: "action", id: "gathered_swarm_damage" },
      { type: "action", id: "gathered_swarm_push" },
      { type: "action", id: "gathered_swarm_self_move" },
    ],
    tags: ["combat"],
  },
  {
    id: "ranger.swarmkeeper.swarmkeeper_magic",
    source: "subclass",
    level: 3,
    tags: ["spells"],
  },
  {
    id: "ranger.swarmkeeper.writhing_tide",
    source: "subclass",
    level: 7,
    grants: [
      { type: "action", id: "writhing_tide" },
      { type: "resource", id: "writhing_tide" },
    ],
    tags: ["movement", "utility"],
  },
  {
    id: "ranger.swarmkeeper.mighty_swarm",
    source: "subclass",
    level: 11,
    tags: ["combat"],
  },
  {
    id: "ranger.swarmkeeper.swarming_dispersal",
    source: "subclass",
    level: 15,
    grants: [
      { type: "action", id: "swarming_dispersal" },
      { type: "resource", id: "swarming_dispersal" },
    ],
    tags: ["defense", "reaction", "movement", "resistance"],
  },
];

const SORCERER_FEATURES: FeatureTemplate[] = [
  {
    id: "sorcerer.spellcasting_sorcerer",
    source: "class",
    level: 1,
  },
  {
    id: "sorcerer.sorcerous_origin",
    source: "class",
    level: 1,
    tags: ["subclass"],
  },
  {
    id: "sorcerer.font_of_magic",
    source: "class",
    level: 2,
    grants: [
      { type: "resource", id: "sorcery_points" },
      { type: "action", id: "font_of_magic_to_spellslots" },
      { type: "action", id: "font_of_magic_from_spellslots" },
    ],
    tags: ["resource"],
  },
  {
    id: "sorcerer.metamagic",
    source: "class",
    level: 3,
    grants: [{ type: "choice", id: "metamagic", picks: 2 }],
    tags: ["build-choice"],
  },
  {
    id: "sorcerer.sorcerous_restoration",
    source: "class",
    level: 20,
    tags: ["resource"],
  },
  {
    id: "sorcerer.aberrant_mind.psionic_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "sorcerer.aberrant_mind.telepathic_speech",
    source: "subclass",
    level: 1,
    grants: [{ type: "action", id: "telepathic_speech" }],
    tags: ["utility", "communication", "bonus-action"],
  },
  {
    id: "sorcerer.aberrant_mind.psionic_sorcery",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "psionic_sorcery" }],
    tags: ["spellcasting"],
  },
  {
    id: "sorcerer.aberrant_mind.psychic_defenses",
    source: "subclass",
    level: 6,
    tags: ["defense", "resistance"],
  },
  {
    id: "sorcerer.aberrant_mind.revelation_in_flesh",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "revelation_in_flesh" }],
    tags: ["transformation", "utility", "bonus-action"],
  },
  {
    id: "sorcerer.aberrant_mind.warping_implosion",
    source: "subclass",
    level: 18,
    grants: [
      { type: "action", id: "warping_implosion" },
      { type: "resource", id: "warping_implosion" },
    ],
    tags: ["combat", "damage", "movement", "aoe"],
  },
  {
    id: "sorcerer.clockwork_soul.clockwork_magic",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "sorcerer.clockwork_soul.restore_balance",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "restore_balance" },
      { type: "resource", id: "restore_balance" },
    ],
    tags: ["control", "reaction"],
  },
  {
    id: "sorcerer.clockwork_soul.bastion_of_law",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "bastion_of_law" }],
    tags: ["defense", "buff"],
  },
  {
    id: "sorcerer.clockwork_soul.trance_of_order",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "trance_of_order" },
      { type: "resource", id: "trance_of_order" },
    ],
    tags: ["combat", "buff", "bonus-action"],
  },
  {
    id: "sorcerer.clockwork_soul.clockwork_cavalcade",
    source: "subclass",
    level: 18,
    grants: [
      { type: "action", id: "clockwork_cavalcade" },
      { type: "resource", id: "clockwork_cavalcade" },
    ],
    tags: ["healing", "utility", "combat", "aoe"],
  },
  {
    id: "sorcerer.divine_soul.divine_magic",
    source: "subclass",
    level: 1,
    grants: [],
    tags: ["spells", "build-choice"],
  },
  {
    id: "sorcerer.divine_soul.favored_by_the_gods",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "favored_by_the_gods" },
      { type: "resource", id: "favored_by_the_gods" },
    ],
    tags: ["utility", "bonus", "saving-throw", "attack-roll"],
  },
  {
    id: "sorcerer.divine_soul.empowered_healing",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "empowered_healing" },
      { type: "resource", id: "empowered_healing" },
    ],
    tags: ["healing", "combat"],
  },
  {
    id: "sorcerer.divine_soul.otherworldly_wings",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "otherworldly_wings" }],
    tags: ["movement", "transformation", "bonus-action"],
  },
  {
    id: "sorcerer.divine_soul.unearthly_recovery",
    source: "subclass",
    level: 18,
    grants: [
      { type: "action", id: "unearthly_recovery" },
      { type: "resource", id: "unearthly_recovery" },
    ],
    tags: ["healing"],
  },
  {
    id: "sorcerer.draconic_bloodline.dragon_ancestor",
    source: "subclass",
    level: 1,
    grants: [],
    tags: ["build-choice", "expertise", "language"],
  },
  {
    id: "sorcerer.draconic_bloodline.draconic_resilience",
    source: "subclass",
    level: 1,
    grants: [],
    tags: ["ac", "maximumHp"],
  },
  {
    id: "sorcerer.draconic_bloodline.elemental_affinity",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "elemental_affinity_damage" },
      { type: "action", id: "elemental_affinity_resistance" },
    ],
    tags: ["combat", "damage", "resistance"],
  },
  {
    id: "sorcerer.draconic_bloodline.dragon_wings",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "dragon_wings_manifest" },
      { type: "action", id: "dragon_wings_dismiss" },
    ],
    tags: ["movement", "transformation", "bonus-action"],
  },
  {
    id: "sorcerer.draconic_bloodline.draconic_presence",
    source: "subclass",
    level: 18,
    grants: [{ type: "action", id: "draconic_presence" }],
    tags: ["combat", "control", "aoe", "concentration"],
  },
  {
    id: "sorcerer.shadow_magic.eyes_of_the_dark",
    source: "subclass",
    level: 1,
    tags: ["senses"],
  },
  {
    id: "sorcerer.shadow_magic.strength_of_the_grave",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "strength_of_the_grave" },
      { type: "resource", id: "strength_of_the_grave" },
    ],
    tags: ["defense"],
  },
  {
    id: "sorcerer.shadow_magic.eyes_of_the_dark_darkness",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "eyes_of_the_dark_darkness" }],
    tags: ["spells"],
  },
  {
    id: "sorcerer.shadow_magic.hound_of_ill_omen",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "hound_of_ill_omen" }],
    tags: ["combat", "summoning"],
  },
  {
    id: "sorcerer.shadow_magic.shadow_walk",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "shadow_walk" }],
    tags: ["movement", "bonus-action"],
  },
  {
    id: "sorcerer.shadow_magic.umbral_form",
    source: "subclass",
    level: 18,
    grants: [{ type: "action", id: "umbral_form" }],
    tags: ["transformation", "defense", "resistance", "bonus-action"],
  },
  {
    id: "sorcerer.storm_sorcery.wind_speaker",
    source: "subclass",
    level: 1,
    tags: ["language"],
  },
  {
    id: "sorcerer.storm_sorcery.tempestuous_magic",
    source: "subclass",
    level: 1,
    grants: [{ type: "action", id: "tempestuous_magic" }],
    tags: ["movement", "bonus-action"],
  },
  {
    id: "sorcerer.storm_sorcery.heart_of_the_storm",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "heart_of_the_storm" }],
    tags: ["combat", "damage", "resistance"],
  },
  {
    id: "sorcerer.storm_sorcery.storm_guide",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "storm_guide_stop_rain" },
      { type: "action", id: "storm_guide_wind_direction" },
    ],
    tags: ["utility", "environment"],
  },
  {
    id: "sorcerer.storm_sorcery.storms_fury",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "storms_fury" }],
    tags: ["combat", "damage", "reaction"],
  },
  {
    id: "sorcerer.storm_sorcery.wind_soul",
    source: "subclass",
    level: 18,
    grants: [
      { type: "action", id: "wind_soul_share_flight" },
      { type: "resource", id: "wind_soul_share_flight" },
    ],
    tags: ["movement", "buff"],
  },
  {
    id: "sorcerer.wild_magic_sorcerer.wild_magic_surge",
    source: "subclass",
    level: 1,
    grants: [{ type: "action", id: "wild_magic_surge" }],
    tags: [],
  },
  {
    id: "sorcerer.wild_magic_sorcerer.tides_of_chaos",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "tides_of_chaos" },
      { type: "resource", id: "tides_of_chaos" },
    ],
    tags: ["utility", "advantage", "skill", "attack", "saving-throw"],
  },
  {
    id: "sorcerer.wild_magic_sorcerer.bend_luck",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "bend_luck" }],
    tags: ["control", "reaction"],
  },
  {
    id: "sorcerer.wild_magic_sorcerer.controlled_chaos",
    source: "subclass",
    level: 14,
    tags: [],
  },
  {
    id: "sorcerer.wild_magic_sorcerer.spell_bombardment",
    source: "subclass",
    level: 18,
    grants: [{ type: "action", id: "spell_bombardment" }],
    tags: ["combat", "damage"],
  },
];

const ROGUE_FEATURES: FeatureTemplate[] = [
  {
    id: "rogue.expertise_rogue",
    source: "class",
    level: 1,
    tags: ["expertise", "skill"],
  },
  {
    id: "rogue.sneak_attack",
    source: "class",
    level: 1,
    grants: [
      { type: "resource", id: "sneak_attack" },
      { type: "action", id: "sneak_attack" },
    ],
    tags: ["combat", "damage"],
  },
  {
    id: "rogue.thieves_cant",
    source: "class",
    level: 1,
    tags: ["language", "roleplay"],
  },
  {
    id: "rogue.cunning_action",
    source: "class",
    level: 2,
    grants: [
      { type: "action", id: "cunning_action_dash" },
      { type: "action", id: "cunning_action_disengage" },
      { type: "action", id: "cunning_action_hide" },
    ],
    tags: ["combat"],
  },
  {
    id: "rogue.roguish_archetype",
    source: "class",
    level: 3,
    tags: ["subclass"],
  },
  {
    id: "rogue.uncanny_dodge",
    source: "class",
    level: 5,
    grants: [{ type: "action", id: "uncanny_dodge" }],
    tags: ["reaction", "defense"],
  },
  {
    id: "rogue.reliable_talent",
    source: "class",
    level: 11,
    tags: ["skill"],
  },
  {
    id: "rogue.blindsense",
    source: "class",
    level: 14,
    tags: ["senses"],
  },
  {
    id: "rogue.slippery_mind",
    source: "class",
    level: 15,
    tags: ["defense"],
  },
  {
    id: "rogue.elusive",
    source: "class",
    level: 18,
    tags: ["defense"],
  },
  {
    id: "rogue.stroke_of_luck",
    source: "class",
    level: 20,
    grants: [
      { type: "resource", id: "stroke_of_luck" },
      { type: "action", id: "stroke_of_luck" },
    ],
    tags: ["combat"],
  },
  {
    id: "rogue.thief.fast_hands",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "fast_hands" }],
    tags: ["utility"],
  },
  {
    id: "rogue.thief.second_story_work",
    source: "subclass",
    level: 3,
    tags: ["movement"],
  },
  {
    id: "rogue.thief.supreme_sneak",
    source: "subclass",
    level: 9,
    grants: [{ type: "action", id: "supreme_sneak" }],
    tags: ["stealth"],
  },
  {
    id: "rogue.thief.use_magic_device",
    source: "subclass",
    level: 13,
    tags: ["utility"],
  },
  {
    id: "rogue.thief.thief_reflexes",
    source: "subclass",
    level: 17,
    grants: [{ type: "action", id: "thief_reflexes" }],
    tags: ["combat", "initiative"],
  },
  {
    id: "rogue.assassin.bonus_proficiencies_assassin",
    source: "subclass",
    level: 3,
    tags: ["proficiency", "tool"],
  },
  {
    id: "rogue.assassin.assassinate",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "assassinate" }],
    tags: ["combat"],
  },
  {
    id: "rogue.assassin.infiltration_expertise",
    source: "subclass",
    level: 9,
    grants: [{ type: "action", id: "infiltration_expertise" }],
    tags: ["roleplay", "downtime"],
  },
  {
    id: "rogue.assassin.impostor",
    source: "subclass",
    level: 13,
    grants: [{ type: "action", id: "impostor" }],
    tags: ["roleplay", "downtime"],
  },
  {
    id: "rogue.assassin.death_strike",
    source: "subclass",
    level: 17,
    grants: [{ type: "action", id: "death_strike" }],
    tags: ["passive", "combat", "damage"],
  },
  {
    id: "rogue.arcane_trickster.spellcasting_arcane_trickster",
    source: "subclass",
    level: 3,
    tags: ["spellcasting"],
  },
  {
    id: "rogue.arcane_trickster.mage_hand_legerdemain",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "mage_hand" }],
    tags: ["utility", "spells"],
  },
  {
    id: "rogue.arcane_trickster.magical_ambush",
    source: "subclass",
    level: 9,
    tags: ["spells", "disadvantage"],
  },
  {
    id: "rogue.arcane_trickster.versatile_trickster",
    source: "subclass",
    level: 13,
    tags: ["combat", "advantage", "bonus-action"],
  },
  {
    id: "rogue.arcane_trickster.spell_thief",
    source: "subclass",
    level: 17,
    grants: [
      { type: "action", id: "spell_thief" },
      { type: "resource", id: "spell_thief" },
    ],
    tags: ["combat", "control", "reaction", "spells"],
  },
  {
    id: "rogue.inquisitive.ear_for_deceit",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "ear_for_deceit" }],
    tags: ["skill"],
  },
  {
    id: "rogue.inquisitive.eye_for_detail",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "eye_for_detail" }],
    tags: ["utility", "bonus-action"],
  },
  {
    id: "rogue.inquisitive.insightful_fighting",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "insightful_fighting" }],
    tags: ["combat", "buff", "bonus-action"],
  },
  {
    id: "rogue.inquisitive.steady_eye",
    source: "subclass",
    level: 9,
    grants: [{ type: "action", id: "steady_eye" }],
    tags: ["skill"],
  },
  {
    id: "rogue.inquisitive.unerring_eye",
    source: "subclass",
    level: 13,
    grants: [
      { type: "action", id: "unerring_eye" },
      { type: "resource", id: "unerring_eye" },
    ],
    tags: ["utility", "senses"],
  },
  {
    id: "rogue.inquisitive.eye_for_weakness",
    source: "subclass",
    level: 17,
    tags: ["combat", "damage"],
  },
  {
    id: "rogue.mastermind.master_of_intrigue",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "master_of_intrigue" }],
    tags: ["proficiency", "tool", "language", "roleplay"],
  },
  {
    id: "rogue.mastermind.master_of_tactics",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "master_of_tactics" }],
    tags: ["utility", "advantage"],
  },
  {
    id: "rogue.mastermind.insightful_manipulator",
    source: "subclass",
    level: 9,
    grants: [{ type: "action", id: "insightful_manipulator" }],
    tags: ["roleplay", "utility"],
  },
  {
    id: "rogue.mastermind.misdirection",
    source: "subclass",
    level: 13,
    grants: [{ type: "action", id: "misdirection" }],
    tags: ["defense", "reaction"],
  },
  {
    id: "rogue.mastermind.soul_of_deceit",
    source: "subclass",
    level: 17,
    tags: ["passive", "roleplay", "defense"],
  },
  {
    id: "rogue.phantom.whispers_of_the_dead",
    source: "subclass",
    level: 3,
    tags: ["proficiency", "utility"],
  },
  {
    id: "rogue.phantom.wails_from_the_grave",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "wails_from_the_grave" },
      { type: "resource", id: "wails_from_the_grave" },
    ],
    tags: ["combat", "damage"],
  },
  {
    id: "rogue.phantom.tokens_of_the_departed",
    source: "subclass",
    level: 9,
    grants: [
      { type: "resource", id: "soul_trinkets" },
      { type: "advantage", id: "tokens_of_the_departed_soul_trinkets" },
      { type: "action", id: "tokens_of_the_departed_capture" },
      { type: "action", id: "tokens_of_the_departed_retribution" },
      { type: "action", id: "tokens_of_the_departed_interrogate" },
    ],
    tags: ["combat", "utility", "reaction"],
  },
  {
    id: "rogue.phantom.ghost_walk",
    source: "subclass",
    level: 13,
    grants: [
      { type: "action", id: "ghost_walk" },
      { type: "resource", id: "ghost_walk" },
    ],
    tags: ["combat", "movement", "transformation"],
  },
  {
    id: "rogue.phantom.deaths_friend",
    source: "subclass",
    level: 17,
    tags: ["passive", "combat"],
  },
  {
    id: "rogue.scout.skirmisher",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "skirmisher" }],
    tags: ["defense", "movement", "reaction"],
  },
  {
    id: "rogue.scout.survivalist",
    source: "subclass",
    level: 3,
    tags: ["proficiency", "skill", "expertise"],
  },
  {
    id: "rogue.scout.superior_mobility",
    source: "subclass",
    level: 9,
    tags: ["movement"],
  },
  {
    id: "rogue.scout.ambush_master",
    source: "subclass",
    level: 13,
    grants: [{ type: "action", id: "ambush_master" }],
    tags: ["combat", "initiative"],
  },
  {
    id: "rogue.scout.sudden_strike",
    source: "subclass",
    level: 17,
    grants: [{ type: "action", id: "sudden_strike" }],
    tags: ["combat", "damage", "bonus-action"],
  },
  {
    id: "rogue.soulknife.psionic_power",
    source: "subclass",
    level: 3,
    grants: [
      { type: "resource", id: "psionic_energy_dice" },
      { type: "action", id: "psionic_energy_die_recover" },
      { type: "resource", id: "psychic_whispers" },
      { type: "action", id: "psychic_whispers" },
      { type: "action", id: "psi_bolstered_knack" },
    ],
    tags: ["resource-pool"],
  },
  {
    id: "rogue.soulknife.psychic_blades",
    source: "subclass",
    level: 3,
    grants: [
      { type: "action", id: "psychic_blade_attack" },
      { type: "action", id: "psychic_blade_offhand_attack" },
    ],
    tags: ["combat", "damage"],
  },
  {
    id: "rogue.soulknife.soul_blades",
    source: "subclass",
    level: 9,
    grants: [
      { type: "action", id: "homing_strikes" },
      { type: "action", id: "psychic_teleportation" },
    ],
    tags: ["combat", "movement", "utility"],
  },
  {
    id: "rogue.soulknife.psychic_veil",
    source: "subclass",
    level: 13,
    grants: [
      { type: "action", id: "psychic_veil" },
      { type: "resource", id: "psychic_veil" },
    ],
    tags: ["utility", "defense"],
  },
  {
    id: "rogue.soulknife.rend_mind",
    source: "subclass",
    level: 17,
    grants: [
      { type: "action", id: "rend_mind" },
      { type: "resource", id: "rend_mind" },
    ],
    tags: ["combat", "control"],
  },
  {
    id: "rogue.swashbuckler.fancy_footwork",
    source: "subclass",
    level: 3,
    grants: [{ type: "action", id: "fancy_footwork" }],
    tags: ["defense"],
  },
  {
    id: "rogue.swashbuckler.rakish_audacity",
    source: "subclass",
    level: 3,
    tags: ["combat", "initiative"],
  },
  {
    id: "rogue.swashbuckler.panache",
    source: "subclass",
    level: 9,
    grants: [{ type: "action", id: "panache" }],
    tags: ["control", "combat", "roleplay"],
  },
  {
    id: "rogue.swashbuckler.elegant_maneuver",
    source: "subclass",
    level: 13,
    grants: [{ type: "action", id: "elegant_maneuver" }],
    tags: ["utility", "bonus-action"],
  },
  {
    id: "rogue.swashbuckler.master_duelist",
    source: "subclass",
    level: 17,
    grants: [
      { type: "action", id: "master_duelist" },
      { type: "resource", id: "master_duelist" },
    ],
    tags: ["combat", "reroll"],
  },
];

const WARLOCK_FEATURES: FeatureTemplate[] = [
  {
    id: "warlock.otherworldly_patron",
    source: "class",
    level: 1,
    tags: ["subclass"],
  },
  {
    id: "warlock.pact_magic",
    source: "class",
    level: 1,
    tags: ["spellcasting"],
  },
  {
    id: "warlock.eldritch_invocations",
    source: "class",
    level: 2,
    grants: [{ type: "choice", id: "eldritch_invocations", picks: 2 }],
    tags: ["build-choice"],
  },
  {
    id: "warlock.pact_boon",
    source: "class",
    level: 3,
    grants: [{ type: "choice", id: "pact_boon", picks: 1 }],
    tags: ["build-choice"],
  },
  {
    id: "warlock.mystic_arcanum_6",
    source: "class",
    level: 11,
    tags: ["spellcasting"],
  },
  {
    id: "warlock.mystic_arcanum_7",
    source: "class",
    level: 13,
    tags: ["spellcasting"],
  },
  {
    id: "warlock.mystic-arcanum_8",
    source: "class",
    level: 15,
    tags: ["spellcasting"],
  },
  {
    id: "warlock.mystic_arcanum_9",
    source: "class",
    level: 17,
    tags: ["spellcasting"],
  },
  {
    id: "warlock.eldritch_master",
    source: "class",
    level: 20,
    grants: [
      { type: "resource", id: "eldritch_master" },
      { type: "action", id: "eldritch_master" },
    ],
    tags: ["utility"],
  },
  {
    id: "warlock.archfey.archfey_expanded_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "warlock.archfey.fey_presence",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "fey_presence" },
      { type: "resource", id: "fey_presence" },
    ],
    tags: ["combat", "control", "aoe"],
  },
  {
    id: "warlock.archfey.misty_escape",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "misty_escape" },
      { type: "resource", id: "misty_escape" },
    ],
    tags: ["defense", "movement", "reaction"],
  },
  {
    id: "warlock.archfey.beguiling_defenses",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "beguiling_defenses" }],
    tags: ["defense", "reaction", "control"],
  },
  {
    id: "warlock.archfey.dark_delirium",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "dark_delirium" },
      { type: "resource", id: "dark_delirium" },
    ],
    tags: ["combat", "control", "concentration"],
  },
  {
    id: "warlock.celestial.celestial_expanded_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "warlock.celestial.bonus_cantrips",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "warlock.celestial.healing_light",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "healing_light" },
      { type: "resource", id: "healing_light_dice" },
    ],
    tags: ["healing"],
  },
  {
    id: "warlock.celestial.radiant_soul",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "radiant_soul" }],
    tags: ["combat", "damage", "resistance"],
  },
  {
    id: "warlock.celestial.celestial_resilience",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "celestial_resilience" }],
    tags: ["defense", "combat"],
  },
  {
    id: "warlock.celestial.searing_vengeance",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "searing_vengeance" },
      { type: "resource", id: "searing_vengeance" },
    ],
    tags: ["combat", "healing", "damage", "aoe", "death-saves"],
  },
  {
    id: "warlock.fathomless.expanded_spell_list_fathomless",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "warlock.fathomless.gift_of_the_sea",
    source: "subclass",
    level: 1,
    tags: ["movement"],
  },
  {
    id: "warlock.fathomless.tentacle_of_the_deeps",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "tentacle_of_the_deeps_summon" },
      { type: "action", id: "tentacle_of_the_deeps_move_attack" },
      { type: "resource", id: "tentacle_of_the_deeps" },
    ],
    tags: ["combat", "damage", "utility"],
  },
  {
    id: "warlock.fathomless.oceanic_soul",
    source: "subclass",
    level: 6,
    tags: ["resistance", "communication"],
  },
  {
    id: "warlock.fathomless.guardian_coil",
    source: "subclass",
    level: 6,
    grants: [{ type: "action", id: "guardian_coil" }],
    tags: ["defense", "reaction"],
  },
  {
    id: "warlock.fathomless.grasping_tentacles",
    source: "subclass",
    level: 10,
    grants: [
      { type: "action", id: "grasping_tentacles" },
      { type: "resource", id: "grasping_tentacles" },
    ],
    tags: ["spells", "control", "defense", "concentration"],
  },
  {
    id: "warlock.fathomless.fathomless_plunge",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "fathomless_plunge" },
      { type: "resource", id: "fathomless_plunge" },
    ],
    tags: ["movement", "utility"],
  },
  {
    id: "warlock.fiend.fiend_expanded_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "warlock.fiend.dark_ones_blessing",
    source: "subclass",
    level: 1,
    tags: ["combat", "defense"],
    grants: [{ type: "action", id: "dark_ones_blessing" }],
  },
  {
    id: "warlock.fiend.dark_ones_own_luck",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "dark_ones_own_luck" },
      { type: "resource", id: "dark_ones_own_luck" },
    ],
    tags: ["utility"],
  },
  {
    id: "warlock.fiend.fiendish_resilience",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "fiendish_resilience" }],
    tags: ["defense", "resistance", "build-choice"],
  },
  {
    id: "warlock.fiend.hurl_through_hell",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "hurl_through_hell" },
      { type: "resource", id: "hurl_through_hell" },
    ],
    tags: ["combat", "damage", "control"],
  },
  {
    id: "warlock.genie.genie_expanded_spells",
    source: "subclass",
    level: 1,
    grants: [],
    tags: ["spells", "build-choice"],
  },
  {
    id: "warlock.genie.genies_vessel",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "replace_vessel" },
      { type: "action", id: "bottled_respite" },
      { type: "action", id: "genies_wrath" },
      { type: "resource", id: "genies_wrath" },
      { type: "resource", id: "bottled_respite" },
    ],
    tags: ["utility", "combat", "damage", "equipment"],
  },
  {
    id: "warlock.genie.elemental_gift",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "elemental_gift_flight" },
      { type: "resource", id: "elemental_gift_flight" },
    ],
    tags: ["movement", "resistance"],
  },
  {
    id: "warlock.genie.sanctuary_vessel",
    source: "subclass",
    level: 10,
    tags: ["rest", "utility", "healing"],
  },
  {
    id: "warlock.genie.limited_wish",
    source: "subclass",
    level: 14,
    grants: [
      { type: "action", id: "limited_wish" },
      { type: "resource", id: "limited_wish" },
    ],
    tags: ["spellcasting", "utility"],
  },
  {
    id: "warlock.great_old_one.great_old_one_expanded_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "warlock.great_old_one.awakened_mind",
    source: "subclass",
    level: 1,
    grants: [{ type: "action", id: "awakened_mind" }],
    tags: ["utility", "communication"],
  },
  {
    id: "warlock.great_old_one.entropic_ward",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "entropic_ward" },
      { type: "resource", id: "entropic_ward" },
    ],
    tags: ["defense", "reaction"],
  },
  {
    id: "warlock.great_old_one.thought_shield",
    source: "subclass",
    level: 10,
    tags: ["passive", "defense", "resistance"],
    grants: [{ type: "action", id: "thought_shield" }],
  },
  {
    id: "warlock.great_old_one.create_thrall",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "create_thrall" }],
    tags: ["control", "utility"],
  },
  {
    id: "warlock.hexblade.hexblade_expanded_spells",
    source: "subclass",
    level: 1,
    tags: ["spells"],
  },
  {
    id: "warlock.hexblade.hex_warrior",
    source: "subclass",
    level: 1,
    grants: [{ type: "action", id: "hex_warrior" }],
    tags: ["proficiency", "combat"],
  },
  {
    id: "warlock.hexblade.hexblades_curse",
    source: "subclass",
    level: 1,
    grants: [
      { type: "action", id: "hexblades_curse" },
      { type: "resource", id: "hexblades_curse" },
    ],
    tags: ["combat", "buff", "debuff"],
  },
  {
    id: "warlock.hexblade.accursed_specter",
    source: "subclass",
    level: 6,
    grants: [
      { type: "action", id: "accursed_specter" },
      { type: "resource", id: "accursed_specter" },
    ],
    tags: ["combat", "summoning", "control"],
  },
  {
    id: "warlock.hexblade.armor_of_hexes",
    source: "subclass",
    level: 10,
    grants: [{ type: "action", id: "armor_of_hexes" }],
    tags: ["defense", "reaction"],
  },
  {
    id: "warlock.hexblade.master_of_hexes",
    source: "subclass",
    level: 14,
    grants: [{ type: "action", id: "master_of_hexes" }],
    tags: ["combat", "buff"],
  },
];

const BASE_FEATURES: FeatureTemplate[] = [
  ...sharedFeatureTemplates,
  ...BARBARIAN_FEATURES,
  ...BARD_FEATURES,
  ...CLERIC_FEATURES,
  ...DRUID_FEATURES,
  ...FIGHTER_FEATURES,
  ...MONK_FEATURES,
  ...PALADIN_FEATURES,
  ...RANGER_FEATURES,
  ...ROGUE_FEATURES,
  ...SORCERER_FEATURES,
  ...WARLOCK_FEATURES,
];
const homebrewFeatures: Record<string, FeatureTemplate> = {};

export function validateFeatureGraph(
  features: Record<string, FeatureTemplate>,
  options: Record<string, OptionTemplate> = {},
): void {
  const hasFeature = (id: string) =>
    Object.prototype.hasOwnProperty.call(features, id);

  for (const feature of Object.values(features)) {
    for (const grant of feature.grants ?? []) {
      if (grant.type === "feature" && !hasFeature(grant.id)) {
        throw new Error(
          `Feature "${feature.id}" references missing feature "${grant.id}"`,
        );
      }
    }
  }

  for (const option of Object.values(options)) {
    for (const grant of option.grants ?? []) {
      if (grant.type === "feature" && !hasFeature(grant.id)) {
        throw new Error(
          `Option "${option.id}" references missing feature "${grant.id}"`,
        );
      }
    }
  }

  const visited = new Set<string>();
  const visiting: string[] = [];

  const visit = (featureId: string): void => {
    const cycleStart = visiting.indexOf(featureId);
    if (cycleStart !== -1) {
      const cycle = [...visiting.slice(cycleStart), featureId];
      throw new Error(`Feature grant cycle detected: ${cycle.join(" -> ")}`);
    }
    if (visited.has(featureId)) {
      return;
    }

    visiting.push(featureId);
    const feature = features[featureId];
    for (const grant of feature.grants ?? []) {
      if (grant.type === "feature") {
        visit(grant.id);
      } else if (grant.type === "choice") {
        for (const option of Object.values(options)) {
          if (!option.poolIds.includes(grant.id)) {
            continue;
          }
          for (const optionGrant of option.grants ?? []) {
            if (optionGrant.type === "feature") {
              visit(optionGrant.id);
            }
          }
        }
      }
    }
    visiting.pop();
    visited.add(featureId);
  };

  for (const featureId of Object.keys(features)) {
    visit(featureId);
  }
}

export function registerHomebrewFeature(feature: FeatureTemplate) {
  if (
    BASE_FEATURES.some((baseFeature) => baseFeature.id === feature.id) ||
    Object.prototype.hasOwnProperty.call(homebrewFeatures, feature.id)
  ) {
    throw new Error(`Duplicate FeatureTemplate id: ${feature.id}`);
  }

  homebrewFeatures[feature.id] = feature;
}

export function getFeatureRegistry(): Record<string, FeatureTemplate> {
  const registry: Record<string, FeatureTemplate> = {};

  for (const feature of [
    ...BASE_FEATURES,
    ...Object.values(homebrewFeatures),
  ]) {
    if (Object.prototype.hasOwnProperty.call(registry, feature.id)) {
      throw new Error(`Duplicate FeatureTemplate id: ${feature.id}`);
    }

    registry[feature.id] = feature;
  }

  validateFeatureGraph(registry);

  return registry;
}

export function getFeatureTemplateById(id: string): FeatureTemplate {
  const feature = getFeatureRegistry()[id];
  if (!feature) {
    throw new Error(`Feature not found: ${id}`);
  }
  return feature;
}
