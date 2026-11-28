import { plainDateOrUndefined } from "../../calendar/normalize-event";
import type { DateRules } from "../../picker";
import type { DateLimitProps } from "./props";

export function dateRulesOf(limits: DateLimitProps, timeZone: string): DateRules {
  return {
    min: plainDateOrUndefined(limits.min, timeZone),
    max: plainDateOrUndefined(limits.max, timeZone),
    isDisabled: limits.isDateDisabled,
  };
}
