import { RRule, Weekday as RuleWeekday, type ByWeekday, type Options } from "rrule";
import { formatClockTime } from "@cutecode/calendar/time";
import { Frequency, Weekday, type Recurrence } from "@cutecode/calendar/types";

import { ruleFrequencies, ruleWeekdays, untilOf, wallClockOfFloating } from "./rule";

const ruleTextKeys = new Set(["freq", "interval", "byweekday", "bymonthday", "bysetpos", "count", "until", "wkst", "dtstart", "tzid"]);

const ignoredLinePattern = /^(DTSTART|EXDATE|RDATE)[:;]/i;

const lineBreakPattern = /\r?\n/;

const frequencyOfRule = new Map(Object.values(Frequency).map((frequency) => [ruleFrequencies[frequency], frequency]));

const weekdayOfRule = new Map(Object.values(Weekday).map((weekday) => [ruleWeekdays[weekday].weekday, weekday]));

function listOf<Item>(value: Item | Item[] | null | undefined): Item[] {
  if (value === null || value === undefined) {
    return [];
  }
  return Array.isArray(value) ? value : [value];
}

function weekdayOf(day: ByWeekday): Weekday | undefined {
  if (typeof day === "number") {
    return weekdayOfRule.get(day);
  }
  const isPlainDay = day instanceof RuleWeekday && day.n === undefined;
  return isPlainDay ? weekdayOfRule.get(day.weekday) : undefined;
}

function optionsOfText(text: string): Partial<Options> | undefined {
  const lines = text
    .split(lineBreakPattern)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !ignoredLinePattern.test(line));
  try {
    return RRule.parseString(lines.join("\n"));
  } catch {
    return undefined;
  }
}

function isSupported(options: Partial<Options>): boolean {
  const keys = Object.entries(options).flatMap(([key, value]) => (value === null || value === undefined ? [] : [key]));
  const hasKnownKeys = keys.every((key) => ruleTextKeys.has(key));
  const hasPlainDays = [...listOf(options.byweekday), ...listOf(options.wkst)].every((day) => weekdayOf(day) !== undefined);
  const hasWholeNumbers = [options.interval, options.count].every((value) => value === undefined || value === null || Number.isInteger(value));
  return hasKnownKeys && hasPlainDays && hasWholeNumbers && listOf(options.bysetpos).length <= 1;
}

function untilTextOf(until: Date): string {
  const wallClock = wallClockOfFloating(until);
  const isDayEnd = until.getUTCHours() === 23 && until.getUTCMinutes() === 59;
  if (wallClock.minute === 0 || isDayEnd) {
    return wallClock.date;
  }
  return `${wallClock.date}T${formatClockTime(wallClock.minute)}`;
}

function recurrenceOfOptions(options: Partial<Options>, frequency: Frequency): Recurrence {
  const byWeekday = listOf(options.byweekday).flatMap((day) => weekdayOf(day) ?? []);
  const byMonthDay = listOf(options.bymonthday);
  const [bySetPosition] = listOf(options.bysetpos);
  const [weekStartsOn] = listOf(options.wkst).flatMap((day) => weekdayOf(day) ?? []);
  return {
    frequency,
    interval: options.interval ?? 1,
    byWeekday: byWeekday.length > 0 ? byWeekday : undefined,
    byMonthDay: byMonthDay.length > 0 ? byMonthDay : undefined,
    bySetPosition,
    count: options.count ?? undefined,
    until: options.until ? untilTextOf(options.until) : undefined,
    weekStartsOn,
  };
}

export function recurrenceOfText(text: string): Recurrence | undefined {
  const options = optionsOfText(text);
  const frequency = options?.freq === undefined ? undefined : frequencyOfRule.get(options.freq);
  if (options === undefined || frequency === undefined || !isSupported(options)) {
    return undefined;
  }
  return recurrenceOfOptions(options, frequency);
}

export function textOfRecurrence(recurrence: Recurrence): string {
  return RRule.optionsToString({
    freq: ruleFrequencies[recurrence.frequency],
    interval: recurrence.interval,
    byweekday: recurrence.byWeekday?.map((weekday) => ruleWeekdays[weekday]) ?? null,
    bymonthday: recurrence.byMonthDay ?? null,
    bysetpos: recurrence.bySetPosition ?? null,
    count: recurrence.count ?? null,
    until: recurrence.until === undefined ? null : untilOf(recurrence.until, "UTC"),
    wkst: recurrence.weekStartsOn === undefined ? null : ruleWeekdays[recurrence.weekStartsOn],
  });
}
