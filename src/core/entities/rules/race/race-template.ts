export type RaceTemplate = {
  id: string;
  name: string;
  description: string;

  features: Record<string, { featureId: string }>;
};
