import { ParsedClass } from "../parsers/parseClass";

export function writeClassTemplate(cls: ParsedClass): string {
  const spellcasting = cls.spellcastingAbility
    ? `
  spellcastingTemplate: {
    id: "${cls.id}_spellcasting",
    ability: "${cls.spellcastingAbility}",
    kind: "standard",
    progression: "${cls.casterProgression}",
  },`
    : "";

  const progressionLevels = Object.entries(cls.featuresByLevel)
    .filter(([, features]) => features.length > 0)
    .map(([lvl, features]) => {
      const refs = features.map((feature) => `"${feature.id}"`).join(", ");
      return `    ${lvl}: [${refs}],`;
    })
    .join("\n");

  return `import { ClassTemplate } from "@/core/entities/rules/class-template";

export const ${cls.id.toUpperCase()}: ClassTemplate = {
  id: "${cls.id}",

  hitDie: ${cls.hitDie},

  primaryAbilities: [], // TODO: fill in
  savingThrows: ["${cls.savingThrows[0]}", "${cls.savingThrows[1]}"],
${spellcasting}
  progression: {
${progressionLevels}
  },
};
`;
}
