import { Ability } from "@/core/entities/rules/ability/ability.types";
import { SpellcastingTemplate } from "./spellcasting-template";
import { Progression } from "./feature-progression";

export type ClassTemplate = {
  id: string;

  hitDie: number;

  primaryAbilities: Ability[];
  savingThrows: [Ability, Ability];

  spellcastingTemplate?: SpellcastingTemplate;
  progression: Progression;
};
