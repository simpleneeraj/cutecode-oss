import { exampleOptions } from "../time-grid/example-data";
import type { FamilyOptions } from "./use-family-settings";

export const familyExampleOptions = {
  locale: exampleOptions.locale,
  timeZone: exampleOptions.timeZone,
  now: exampleOptions.now,
} satisfies FamilyOptions;
