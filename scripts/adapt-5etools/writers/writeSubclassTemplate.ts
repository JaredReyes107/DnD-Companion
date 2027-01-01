import { ParsedSubclass } from "../parsers/parseSubclass";

export function writeSubclassTemplate(sub: ParsedSubclass): string {
  const constName = sub.id.toUpperCase();

  const spellcasting = sub.spellcastingAbility
    ? `
  spellcastingTemplate: {
    id: "${sub.id}_spellcasting",
    ability: "${sub.spellcastingAbility}",
    kind: "standard",
    progression: "${sub.casterProgression}",
  },`
    : "";

  const progressionLevels = Object.entries(sub.featuresByLevel)
    .filter(([, features]) => features.length > 0)
    .map(([lvl, features]) => {
      const refs = features.map((feature) => `"${feature.id}"`).join(", ");
      return `    ${lvl}: [${refs}],`;
    })
    .join("\n");

  return `import { SubclassTemplate } from "@/core/entities/rules/subclass-template";

export const ${constName}: SubclassTemplate = {
  id: "${sub.id}",
  classId: "${sub.classId}",
${spellcasting}
  progression: {
${progressionLevels}
  },
};
`;
}
