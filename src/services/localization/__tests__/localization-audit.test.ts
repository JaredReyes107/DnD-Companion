import * as fs from "fs";
import * as path from "path";

import { ABILITIES } from "@/core/entities/rules/ability/ability.types";
import { getActionRegistry } from "@/core/data/registries/actions.registry";
import { getAllClassTemplates } from "@/core/data/registries/classes.registry";
import { getCheckNodeRegistry } from "@/core/data/registries/check-nodes.registry";
import { getFeatureRegistry } from "@/core/data/registries/features.registry";
import { getLanguageNodeRegistry } from "@/core/data/registries/language-nodes.registry";
import { getOptionRegistry } from "@/core/data/registries/options.registry";
import { getResourceRegistry } from "@/core/data/registries/resources.registry";
import { getStatusRegistry } from "@/core/data/registries/status.registry";
import { getSubclassRegistry } from "@/core/data/registries/subclasses.registry";
import { SKILL_NODES } from "@/core/data/rules/checks/skill-nodes";
import { GAME_LOCALIZATION } from "@/services/localization/game-localization.registry";
import {
  GameLocale,
  LocalizationNamespace,
} from "@/services/localization/game-localization.types";

export const REQUIRED_NAMESPACES: LocalizationNamespace[] = [
  "abilities",
  "skills",
  "classes",
  "subclasses",
];

type AuditGap = {
  namespace: LocalizationNamespace;
  id: string;
  missingName: boolean;
  missingDescription: boolean;
};

const auditTargets: Record<LocalizationNamespace, Record<string, unknown>> = {
  alignments: {},
  races: {},
  abilities: Object.fromEntries(ABILITIES.map((id) => [id, {}])),
  classes: Object.fromEntries(
    getAllClassTemplates().map((template) => [template.id, {}]),
  ),
  subclasses: getSubclassRegistry(),
  features: {
    ...getFeatureRegistry(),
    ...getOptionRegistry(),
  },
  resources: getResourceRegistry(),
  actions: getActionRegistry(),
  costOptions: {},
  skills: Object.fromEntries(
    Object.entries(SKILL_NODES).filter(([id]) => id !== "initiative"),
  ),
  checkNodes: getCheckNodeRegistry(),
  languages: getLanguageNodeRegistry(),
  statuses: getStatusRegistry(),
  equipment: {},
  spells: {},
};

const missingText = (value: string | undefined): boolean =>
  value === undefined || value.trim().length === 0;

const auditNamespace = (
  locale: GameLocale,
  namespace: LocalizationNamespace,
): AuditGap[] => {
  const category = GAME_LOCALIZATION[locale][namespace];

  return Object.keys(auditTargets[namespace])
    .sort((a, b) => a.localeCompare(b))
    .flatMap((id): AuditGap[] => {
      const entry = category?.[id];
      const missingName = missingText(entry?.name);
      const missingDescription = missingText(entry?.description);
      return missingName || missingDescription
        ? [{ namespace, id, missingName, missingDescription }]
        : [];
    });
};

const formatGap = (gap: AuditGap): string => {
  const missing: string[] = [];
  if (gap.missingName) missing.push("name");
  if (gap.missingDescription) missing.push("description");
  return `- ${gap.id}: missing ${missing.join(" and ")}`;
};

describe("localization audit", () => {
  it("reports deterministic gaps and fails only required namespaces", () => {
    const locales: GameLocale[] = ["en", "es"];
    const namespaces = (
      Object.keys(auditTargets) as LocalizationNamespace[]
    ).filter((namespace) => Object.keys(auditTargets[namespace]).length > 0);

    const allGaps: Record<GameLocale, AuditGap[]> = {
      en: [],
      es: [],
    };

    for (const locale of locales) {
      allGaps[locale] = namespaces
        .flatMap((namespace) => auditNamespace(locale, namespace))
        .sort(
          (a, b) =>
            a.namespace.localeCompare(b.namespace) || a.id.localeCompare(b.id),
        );
    }

    const reportLines = ["# Localization gaps", ""];
    for (const locale of locales) {
      reportLines.push(`## ${locale}`, "");
      if (allGaps[locale].length === 0) {
        reportLines.push("No gaps found.", "");
        continue;
      }

      let currentNamespace = "";
      for (const gap of allGaps[locale]) {
        if (gap.namespace !== currentNamespace) {
          currentNamespace = gap.namespace;
          reportLines.push(`### ${currentNamespace}`, "");
        }
        reportLines.push(formatGap(gap));
      }
      reportLines.push("");
    }

    reportLines.push("## Required namespace status", "");
    for (const namespace of REQUIRED_NAMESPACES) {
      const gaps = locales.flatMap((locale) =>
        allGaps[locale].filter(
          (gap) => gap.namespace === namespace && gap.missingName,
        ),
      );
      reportLines.push(
        `- ${namespace}: ${gaps.length === 0 ? "PASS" : "FAIL"}`,
      );
    }
    reportLines.push("");

    const reportPath = path.join(
      process.cwd(),
      "docs",
      "proposals",
      "localization-gaps.md",
    );
    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, `${reportLines.join("\n")}\n`, "utf8");

    for (const locale of locales) {
      const gaps = allGaps[locale].filter((gap) =>
        REQUIRED_NAMESPACES.includes(gap.namespace),
      );
      console.log(
        `[localization audit:${locale}]`,
        gaps.length === 0
          ? "required namespaces pass"
          : gaps.map(formatGap).join("; "),
      );
    }

    const requiredFailures = locales.flatMap((locale) =>
      allGaps[locale].filter(
        (gap) => REQUIRED_NAMESPACES.includes(gap.namespace) && gap.missingName,
      ),
    );
    expect(requiredFailures.map(formatGap)).toEqual([]);
  });
});
