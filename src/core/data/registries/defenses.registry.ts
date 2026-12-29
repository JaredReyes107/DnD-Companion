import { DefenseTemplate } from "@/core/entities/rules/defense-template";

export const BASE_DEFENSES: Record<string, DefenseTemplate> = {
  rage_resistance: {
    id: "rage_resistance",
    kind: "resistance",
    damageTypes: ["Bludgeoning", "Piercing", "Slashing"],
  },
};
const homebrewDefenses: Record<string, DefenseTemplate> = {};

export function registerHomebrewDefense(template: DefenseTemplate): void {
  if (
    Object.prototype.hasOwnProperty.call(BASE_DEFENSES, template.id) ||
    Object.prototype.hasOwnProperty.call(homebrewDefenses, template.id)
  ) {
    throw new Error(`Duplicate DefenseTemplate id: ${template.id}`);
  }
  homebrewDefenses[template.id] = template;
}

export function getDefenseRegistry(): Record<string, DefenseTemplate> {
  return { ...BASE_DEFENSES, ...homebrewDefenses };
}

export function getDefenseTemplateById(id: string): DefenseTemplate {
  const template = getDefenseRegistry()[id];
  if (!template) throw new Error(`DefenseTemplate not found: ${id}`);
  return template;
}
