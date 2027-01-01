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

const BASE_FEATURES: FeatureTemplate[] = [
  ...sharedFeatureTemplates,
  ...BARBARIAN_FEATURES,
  ...BARD_FEATURES,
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
