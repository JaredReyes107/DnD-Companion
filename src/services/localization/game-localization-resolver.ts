import {
  GameLocale,
  GameLocalizedEntry,
  LocalizationNamespace,
} from "./game-localization.types";
import { GAME_LOCALIZATION } from "./game-localization.registry";
import {
  getHomebrewText,
  getHomebrewTextAnyLocale,
} from "./homebrew-localization";

export function resolveGameText(
  category: LocalizationNamespace,
  id: string,
  field: keyof GameLocalizedEntry,
  locale: GameLocale,
): string | undefined {
  const exactHomebrew = getHomebrewText(locale, category, id, field);
  if (exactHomebrew !== undefined) return exactHomebrew;

  const exactRegistry = GAME_LOCALIZATION[locale][category]?.[id]?.[field];
  if (exactRegistry !== undefined) return exactRegistry;

  const fallbackLocale: GameLocale = locale === "en" ? "es" : "en";
  const fallbackRegistry =
    GAME_LOCALIZATION[fallbackLocale][category]?.[id]?.[field];
  if (fallbackRegistry !== undefined) return fallbackRegistry;

  return getHomebrewTextAnyLocale(locale, category, id, field);
}
