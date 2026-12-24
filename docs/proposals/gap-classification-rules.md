# Gap hit classification rules

These rules classify collector hits, not owner IDs. The input is `rawText` only; IDs, file
names, and existing aggregate counts do not influence a match. Rules run in ascending priority
order, case-insensitively. The first matching pattern assigns `cluster` and `ruleId`.
`source` records the collector pattern that matched the source line. A hit with no rule match has
`cluster: "unclassified"` and `ruleId: null`; it is not forced into a cluster.

| Priority | Rule ID | Pattern (case-insensitive regex) | Cluster |
|---:|---|---|---|
| 1 | G01 | `\bunbounded\b\|\bunlimited.{0,80}\b(?:infinity\|use\|resource\|charges?)\b` | Unlimited uses |
| 2 | G02 | `\b(?:recharge\|reset\|recover(?:y\|ed)?\|refill)\b` | Missing trigger / Recharge variant |
| 3 | G03 | `\bvariable\b.*\b(?:cost\|resource\|slot\|ki\|point\|dice?\|conversion)\b\|\bvariable[- ](?:cost\|resource\|ki)\b\|\bupcast(?:ing)?\b\|partial-resource-spend\|spend any number\|slot choice to expend\|per slot\b` | Variable cost |
| 4 | G04 | `\bfallback\b\|alternate cost\|(?:spend\|expend).{0,80}\b(?:or\|slot\|charge\|resource)\b` | Fallback payer |
| 5 | G05 | `equipment\|weapon\|item modifier\|proficien\w*\|carried\|equipped\|wearing\|no armor\|armor restriction\|armor gate\|armor proficiency\|armor becomes` | Equipment dependency |
| 6 | G06 | `summon\|familiar\|companion\|construct\|cannon\|specter` | Summon/companion |
| 7 | G07 | `resourceAtLeast\|resource value\|resource.{0,30}(?:current\|charge\|zero\|at least\|= 0)\|charge.{0,30}(?:condition\|when\|at least\|0)` | Resource-value-gated passive |
| 8 | G08 | `status\|condition\|resistance\|immune\|immunity\|invisible\|concentration\|mark\|modifier\|incapacitat\|duration\|temp hp` | Status-bound effect |
| 9 | G09 | `\bself-vs-other(?:-actor)?\b\|\bactor gap\b\|\bself or other\b\|\beither self\b\|\bother actor\b` | Self-vs-other actor |
| 10 | G10 | `attack\|save\|damage\|roll\|advantage\|disadvantage\|reroll\|critical` | Roll-affecting rider |
| 11 | G11 | `\b(?:ally\|allies\|enemy\|enemies\|target\|actor)\b\|\bother creature\b` | Self-vs-other actor |
| 12 | G12 | `\btrigger\b\|\bhook\b\|\brest\b\|\brecharge\b\|\binitiative\b\|\bturn\b\|action log\|\bon(?:attack\|damage\|initiative\|turn\|spell\|zero hp)\b` | Missing trigger |
| 13 | G13 | `spell\|slot\|cantrip\|ritual\|casting\|cast` | Spell integration |
| 14 | G14 | `language\|choice/pool\|registry\|description only\|stub\|not modeled` | Other |

## Status-bound primary-capability tie-breaks

These priorities are represented in the ordered rules above and apply per hit:

1. Item/equipment eligibility or modification is Equipment dependency, even if the same
   comment also mentions a status or roll.
2. A hit that applies, removes, checks, or maintains runtime state (including duration or
   termination) is Status-bound, even when it also has a roll effect. Marks and target-bound
   state are Status-bound.
3. Explicit self/other actor routing is Self-vs-other when it is the missing capability, not
   merely a secondary mention of a target.
4. A direct roll change with no runtime state is Roll-affecting.
5. General self/other actor routing is Self-vs-other only when no higher-priority capability
   matches.

The regex rules intentionally remain small and contain no per-ID exceptions. Review the
unclassified remainder in batches; add an ordered rule here for each adopted classification.
