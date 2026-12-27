import { TimingTrigger } from "./trigger";

export type ChoicePoolTemplate = {
  id: string;

  selectionTrigger: TimingTrigger;

  optionIds: string[];

  allowDuplicates?: boolean;
};
