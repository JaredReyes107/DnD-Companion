# Gap hit classification rules

The inventory input is the merged `rawText` plus its owner `id` and `file`. Rules run in
priority order; the first match assigns `cluster` and `ruleId`. Text rules are
case-insensitive except for B01, whose phrase is intentionally exact. ID triage rules match
both the listed owner ID and file path where needed to disambiguate repeated IDs.

| Priority | Rule ID | Match | Cluster |
|---:|---|---|---|
| 1 | B01 | Exact text `resources, actions, combatRole` | boilerplate (`out of scope (stub)`) |
| 2 | T01 | Listed invocation IDs in `src/core/data/rules/options/warlock-options.ts`: `invocation_voice_of_the_chain_master`, `invocation_aspect_of_the_moon`, `invocation_eldritch_smite`, `invocation_gift_of_the_ever_living_ones`, `invocation_bond_of_the_talisman`, `invocation_far_scribe`, `invocation_gift_of_the_protectors_trigger`, `invocation_protection_of_the_talisman`, `invocation_rebuke_of_the_talisman` | Option prerequisite |
| 3 | T02 | Listed IDs in their matching class feature files: `extra_attack` (`Barbarian.ts`), `barbarian.persistent_rage` (`Barbarian.ts`), `druid.wild_shape_improvement` (`Druid.ts`), `ability_score_improvement` (`Fighter.ts`), `artificer.armorer.perfected_armor` (`armorer.ts`), `eldritch_cannon_detonate` and `artificer.artillerist.fortified_position` (`artillerist.ts`), `fanatical_focus` (`Zealot.ts`), `cleric.light.improved_flare` (`light.ts`), `cleric.trickery.improved_duplicity` (`trickery.ts`), `druid.moon.circle_forms` (`moon.ts`), `druid.stars.twinkling_constellations` (`stars.ts`), `fighter.champion.additional_fighting_style` (`Champion.ts`), `monk.mercy.flurry_of_healing_and_harm` (`mercy.ts`), `wizard.bladesinging.song_of_victory` (`bladesinging.ts`), `rogue.expertise_rogue` (`Rogue.ts`) | Override authoring |
| 4 | T03 | `magic_awareness` in `wild-magic-actions.ts`, `stone_rune_passive` in `rune-knight-options.ts`, or `aspect_eagle` in `totem-warrior-options.ts` | Senses |
| 5 | T04 | `totem_spirit_tiger`, `aspect_wolf`, `aspect_elk`, or `attunement_eagle` in `totem-warrior-options.ts`; `rogue.scout.superior_mobility` in `scout.ts`; or `monk.drunken_master.intoxicated_frenzy` in `drunken-master.ts` | Movement modes |
| 6 | T05 | `metamagic_distant_spell`, `mantle_of_majesty_command`, or `misty_wanderer` | Spell integration |
| 7 | T06 | `bard.song_of_rest`, `druid.dreams.hearth_of_moonlight_and_shadow`, `form_of_the_beast_weapon`, `limited_wish`, `arcane_recovery`, `power_surge`, or `fanatical_focus` in `zealot-resources.ts` | Missing trigger |
| 8 | T07 | `guardian_coil` | Self-vs-other actor |
| 9 | T08 | `bard.lore.peerless_skill` | Roll-affecting rider |
| 10 | T09 | `pact_of_the_talisman_aid` or `rogue.thief.use_magic_device` | Equipment dependency |
| 11 | T10 | `ranger`, `bard.swords.fighting_style`, or `starry_form`; `ability_score_improvement` in `feats.ts` | Other |
| 12 | G01 | `\bunbounded\b\|\bunlimited.{0,80}\b(?:infinity\|use\|resource\|charges?)\b` | Unlimited uses |
| 13 | G02 | `\b(?:recharge\|reset(?:s)?\|recover(?:y\|ed)?\|refill)\b` | Missing trigger / Recharge variant |
| 14 | G03 | `\bvariable\b.*\b(?:cost\|resource\|slot\|ki\|point\|dice?\|conversion)\b\|\bvariable[- ](?:cost\|resource\|ki)\b\|\bupcast(?:ing)?\b\|partial-resource-spend\|spend any number\|slot choice to expend\|per slot\b` | Variable cost |
| 15 | G04 | `\bfallback\b\|alternate cost\|(?:spend\|expend).{0,80}\b(?:or\|slot\|charge\|resource)\b` | Fallback payer |
| 16 | G05a | `Item to inventory\|Create item\|Creates a\|smith's tools\|tool proficiency\|tools of the trade\|needs ... tools\|with tools` | Equipment dependency |
| 17 | G05 | `equipment\|weapon\|item modifier\|proficien\w*\|carried\|equipped\|wearing\|no armor\|armor restriction\|armor gate\|armor proficiency\|armor becomes\|tool(s)` | Equipment dependency |
| 18 | G06 | `summon\|familiar\|companion\|construct\|cannon\|specter` | Summon/companion |
| 19 | G07 | `resourceAtLeast\|resource value\|resource.{0,30}(?:current\|charge\|zero\|at least\|= 0)\|charge.{0,30}(?:condition\|when\|at least\|0)` | Resource-value-gated passive |
| 20 | G08a | `\bregain\s+HP\b\|\bheal(?:ing)?\b\|\btemp\s*HP\b` | Healing/temp HP effect |
| 21 | G08b | `\bonly\s+(?:if\|after)\b\|\bafter the attack action\b` | Missing trigger |
| 22 | G08c | `reduce.{0,60}\bspeed\b\|(?:^|\s)-5\s+spd\b\|\bprone\b\|\bspeed\s*0\b` | Status-bound effect |
| 23 | G08d | `\bspell.{0,40}duration\b\|\bduration.{0,40}\bspell\b` | Spell integration |
| 24 | G09 | `\bself-vs-other(?:-actor)?\b\|\bactor gap\b\|\bself or other\b\|\beither self\b\|\bother actor\b` | Self-vs-other actor |
| 25 | G10 | `status\|condition\|resistance\|immune\|immunity\|invisible\|concentration\|mark\|modifier\|incapacitat\|duration\|temp\s*hp\|\baura\b\|\bAC\b\|armor class` | Status-bound effect |
| 26 | G11 | `\btrigger(?:s\|ed)?\b\|actiontrigger\|\bhook\b\|\brest\b\|\brecharge\b\|\binitiative\b\|\bturn\b\|action log\|\bon(?:attack\|damage\|initiative\|turn\|spell\|zero hp)\b` | Missing trigger |
| 27 | G12 | `attack\|save\|damage\|roll\|advantage\|disadvantage\|reroll\|critical\|\bcrit\b` | Roll-affecting rider |
| 28 | G13 | `\b(?:ally\|allies\|enemy\|enemies\|target\|actor)\b\|\bother creature\b` | Self-vs-other actor |
| 29 | G14 | `spell\|slot\|cantrip\|ritual\|casting\|cast` | Spell integration |
| 30 | G15 | `language\|choice/pool\|registry\|description only\|stub\|not modeled` | Other |

T01–T10 are occurrence selectors: they require both the listed ID and the named file when
one is shown. This keeps repeated IDs at different locations from being assigned the wrong
cluster. Remaining unmatched occurrences stay `cluster: "unclassified"` with
`ruleId: null`; these receive `manualTag: "deferred"` rather than a guessed rule assignment.

## Status-bound primary-capability tie-breaks

These rules apply per merged comment hit:

1. Item/equipment eligibility or creation is Equipment dependency, even if the same comment
   also mentions a status or roll.
2. Explicit healing/temp HP, missing `Only if` / `Only after` triggers, and speed/prone state
   use their dedicated rules before generic status or roll keywords.
3. A hit that applies, removes, checks, or maintains runtime state is Status-bound even when
   it also has a roll effect. Marks and target-bound state are Status-bound.
4. Explicit self/other actor routing is Self-vs-other when it is the missing capability, not
   merely a secondary mention of a target.
5. A direct roll change with no runtime state is Roll-affecting.

Adjacent `//` comment lines form one hit. Its `line` is the first line and `rawText` joins
the consecutive comment lines with spaces. The `source` field records the first collector
pattern found in that merged comment.
