import { GrantorRef } from "@/core/entities/rules/grantor";
import { SourceSegment } from "./inspection.types";

/**
 * Converts a `GrantorRef[]` chain (root to immediate grantor) into a
 * `SourceChainView` (`SourceSegment[]`) for the inspection UI.
 *
 * Pure view-model function: ids and evaluated values only, no localized
 * strings, no React. `instanceId` is dropped because `SourceSegment` carries
 * no instance identifier.
 */
export function describeChain(chain: GrantorRef[]): SourceSegment[] {
  return chain.map((ref) => {
    switch (ref.kind) {
      case "class-slot":
        return { kind: "class", classId: ref.classId, level: ref.level };
      case "subclass":
        return {
          kind: "subclass",
          subclassId: ref.subclassId,
          level: ref.level,
        };
      case "feature":
        return { kind: "feature", id: ref.id };
      case "option":
        return { kind: "option", id: ref.id, poolId: ref.poolId };
      case "acquisition":
        return { kind: "acquisition", id: ref.id };
    }
  });
}
