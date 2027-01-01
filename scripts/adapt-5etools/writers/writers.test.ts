import { ParsedClass } from "../parsers/parseClass";
import { ParsedSubclass } from "../parsers/parseSubclass";
import { writeClassTemplate } from "./writeClassTemplate";
import { writeSubclassTemplate } from "./writeSubclassTemplate";

describe("5etools owner writers", () => {
  it("writes class progression refs without inline FeatureTemplate objects", () => {
    const parsed: ParsedClass = {
      id: "test_class",
      hitDie: 8,
      savingThrows: ["str", "con"],
      featuresByLevel: {
        1: [
          {
            id: "test_class.first_feature",
            level: 1,
            gainSubclassFeature: false,
            tags: [],
          },
        ],
        3: [
          {
            id: "test_class.second_feature",
            level: 3,
            gainSubclassFeature: true,
            tags: ["subclass"],
          },
        ],
      },
    };

    const output = writeClassTemplate(parsed);

    expect(output).toContain("progression:");
    expect(output).toContain('1: ["test_class.first_feature"]');
    expect(output).toContain('3: ["test_class.second_feature"]');
    expect(output).not.toContain("featuresByLevel:");
    expect(output).not.toContain("source:");
  });

  it("writes subclass progression refs without inline FeatureTemplate objects", () => {
    const parsed: ParsedSubclass = {
      id: "test_subclass",
      classId: "test_class",
      featuresByLevel: {
        3: [
          {
            id: "test_subclass.signature",
            level: 3,
            gainSubclassFeature: false,
            tags: [],
          },
        ],
      },
    };

    const output = writeSubclassTemplate(parsed);

    expect(output).toContain("progression:");
    expect(output).toContain('3: ["test_subclass.signature"]');
    expect(output).not.toContain("featuresByLevel:");
    expect(output).not.toContain("source:");
  });
});
