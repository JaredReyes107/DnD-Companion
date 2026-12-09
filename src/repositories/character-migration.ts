import { Character } from "@/core/entities/character/Character";
import { ClassInstance } from "@/core/entities/character/class-instance";
import { CharacterClasses } from "@/core/entities/character/character-classes";
import {
  defaultScalarFields,
  defaultCharacterClasses,
} from "./character-defaults";
import { Acquisition } from "@/core/entities/rules/grantor";

/**
 * Normalizes a raw, possibly-stale object from AsyncStorage into a valid
 * Character. Runs on every read so schema changes never crash the UI on
 * old saved data.
 *
 * Strategy: static scalar/object fields are backfilled from
 * defaultScalarFields when missing or malformed. Dynamic maps
 * (keyed by runtime IDs) default to {} wholesale rather than being
 * merged key-by-key. `classes` gets dedicated shape migration since its
 * legacy shape doesn't structurally resemble the current one.
 */
export function hydrateCharacter(raw: unknown): Character {
  const record = asRecord(raw);
  const rest = { ...record };
  delete rest.features;
  delete rest.acquisitions;

  return {
    ...defaultScalarFields,
    ...rest,
    classes: hydrateCharacterClasses(record.classes),
    acquisitions: hydrateAcquisitions(record),
    featureChoices: hydrateMap(record.featureChoices),
    resources: hydrateMap(record.resources),
    statModifiers: hydrateMap(record.statModifiers),
  } as Character;
}

function hydrateAcquisitions(
  record: Record<string, unknown>,
): Record<string, Acquisition> {
  const existing = hydrateMap<Acquisition>(record.acquisitions);
  if (Object.keys(existing).length > 0 || isRecord(record.acquisitions)) {
    return existing;
  }

  const acquisitions: Record<string, Acquisition> = {};
  const legacyFeatures = hydrateMap(record.features);

  for (const [id, legacyValue] of Object.entries(legacyFeatures)) {
    if (!isRecord(legacyValue)) continue;

    const featureId =
      typeof legacyValue.featureId === "string"
        ? legacyValue.featureId
        : undefined;
    if (!featureId) continue;

    const sourceId =
      typeof legacyValue.sourceId === "string"
        ? legacyValue.sourceId
        : undefined;
    acquisitions[id] = {
      id,
      grantor: { kind: "feature", id: featureId },
      reason: sourceId
        ? { kind: "homebrew", label: sourceId }
        : { kind: "innate" },
    };
  }

  return acquisitions;
}

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Defaults any dynamic, runtime-keyed map field to {} if missing/malformed. */
function hydrateMap<T>(raw: unknown): Record<string, T> {
  return isRecord(raw) ? (raw as Record<string, T>) : {};
}

function hydrateCharacterClasses(raw: unknown): CharacterClasses {
  if (isRecord(raw) && Array.isArray(raw.order) && isRecord(raw.byId)) {
    // Already the current { byId, order } shape.
    return raw as unknown as CharacterClasses;
  }

  // Legacy shape assumed: a plain array of class-like objects.
  // Confirm/adjust once the real legacy shape is known — currently
  // unverified, since no pre-{byId,order} character was inspected.
  const legacyArray = Array.isArray(raw) ? raw : [];
  const byId: Record<string, ClassInstance> = {};
  const order: string[] = [];

  for (const entry of legacyArray) {
    const classEntry = asRecord(entry);
    const classId = classEntry.classId as string | undefined;
    if (!classId) continue;

    byId[classId] = {
      classId,
      level: typeof classEntry.level === "number" ? classEntry.level : 1,
      subclassId: classEntry.subclassId as string | undefined,
      spellcastingInstance: classEntry.spellcastingInstance as
        | ClassInstance["spellcastingInstance"]
        | undefined,
    };
    order.push(classId);
  }

  return order.length > 0 ? { byId, order } : defaultCharacterClasses;
}
