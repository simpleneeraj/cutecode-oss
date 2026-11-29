import { RRule, Weekday as RuleWeekday, type ByWeekday, type Options } from "rrule";
import { isPlainDate, isTimeZone, parseDateTime } from "@cutecode/calendar/time";
import { Frequency, Weekday, type Recurrence } from "@cutecode/calendar/types";

import { ruleFrequencies, ruleWeekdays, untilOf } from "./rule";

const ruleTextKeys = new Set(["freq", "interval", "byweekday", "bymonthday", "bysetpos", "count", "until", "wkst", "dtstart", "tzid"]);

const ruleTextPatterns = {
  ignoredLine: /^(DTSTART|EXDATE|RDATE)[:;]/i,
  lineBreak: /\r?\n/,
  until: /(?:^|[;:])UNTIL=([^;\s]+)/im,
  exceptionLine: /^EXDATE(?<parameters>;[^:]*)?:(?<values>.+)$/i,
  exceptionZone: /;TZID=(?<zone>[^;:]+)/i,
  stamp: /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z?))?$/i,
  offset: /(?:Z|[+-]\d{2}(?::?\d{2})?)$/i,
  isoNoise: /[-:]|\.\d+/g,
  milliseconds: /\.\d+Z$/,
};

const dayEndClock = "235959";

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

function linesOf(text: string): string[] {
  return text
    .split(ruleTextPatterns.lineBreak)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function optionsOfText(text: string): Partial<Options> | undefined {
  const lines = linesOf(text).filter((line) => !ruleTextPatterns.ignoredLine.test(line));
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

function utcTextOf(instant: number): string {
  return new Date(instant).toISOString().replace(ruleTextPatterns.milliseconds, "Z");
}

function stampValueOf(parts: (string | undefined)[], zone: string | undefined): string {
  const [year, month, day, hour, minute, second, utc] = parts;
  const date = `${year}-${month}-${day}`;
  const isDateOnly = hour === undefined;
  if (isDateOnly) {
    return date;
  }
  const floating = `${date}T${hour}:${minute}:${second}`;
  const isUtc = utc !== undefined && utc !== "";
  if (isUtc) {
    return `${floating}Z`;
  }
  return zone === undefined ? floating : utcTextOf(parseDateTime(floating, zone));
}

function stampPartsOf(value: string | undefined): (string | undefined)[] | undefined {
  return value === undefined ? undefined : ruleTextPatterns.stamp.exec(value.trim())?.slice(1);
}

function untilTextOf(text: string): string | undefined {
  const parts = stampPartsOf(ruleTextPatterns.until.exec(text)?.[1]);
  if (parts === undefined) {
    return undefined;
  }
  const isDayEnd = parts.slice(3, 6).join("") === dayEndClock;
  return isDayEnd ? parts.slice(0, 3).join("-") : stampValueOf(parts, undefined);
}

function exceptionDatesOf(text: string): string[] {
  return linesOf(text).flatMap((line) => {
    const groups = ruleTextPatterns.exceptionLine.exec(line)?.groups;
    if (groups === undefined) {
      return [];
    }
    const { parameters = "", values = "" } = groups;
    const named = ruleTextPatterns.exceptionZone.exec(parameters)?.groups?.zone;
    const zone = named !== undefined && isTimeZone(named) ? named : undefined;
    return values.split(",").flatMap((value) => {
      const parts = stampPartsOf(value);
      return parts === undefined ? [] : [stampValueOf(parts, zone)];
    });
  });
}

function recurrenceOfOptions(options: Partial<Options>, frequency: Frequency, text: string): Recurrence {
  const byWeekday = listOf(options.byweekday).flatMap((day) => weekdayOf(day) ?? []);
  const byMonthDay = listOf(options.bymonthday);
  const [bySetPosition] = listOf(options.bysetpos);
  const [weekStartsOn] = listOf(options.wkst).flatMap((day) => weekdayOf(day) ?? []);
  const exceptionDates = exceptionDatesOf(text);
  return {
    frequency,
    interval: options.interval ?? 1,
    byWeekday: byWeekday.length > 0 ? byWeekday : undefined,
    byMonthDay: byMonthDay.length > 0 ? byMonthDay : undefined,
    bySetPosition,
    count: options.count ?? undefined,
    until: untilTextOf(text),
    exceptionDates: exceptionDates.length > 0 ? exceptionDates : undefined,
    weekStartsOn,
  };
}

export function recurrenceOfText(text: string): Recurrence | undefined {
  const options = optionsOfText(text);
  const frequency = options?.freq === undefined ? undefined : frequencyOfRule.get(options.freq);
  if (options === undefined || frequency === undefined || !isSupported(options)) {
    return undefined;
  }
  return recurrenceOfOptions(options, frequency, text);
}

function compactUtc(instant: number): string {
  return new Date(instant).toISOString().replace(ruleTextPatterns.isoNoise, "");
}

function stampOf(value: string): string {
  if (isPlainDate(value)) {
    return compactUtc(untilOf(value, "UTC").getTime());
  }
  const stamp = compactUtc(parseDateTime(value, "UTC"));
  return ruleTextPatterns.offset.test(value) ? stamp : stamp.slice(0, -1);
}

function exceptionLineOf(value: string): string {
  return isPlainDate(value) ? `EXDATE;VALUE=DATE:${value.replaceAll("-", "")}` : `EXDATE:${stampOf(value)}`;
}

export function textOfRecurrence(recurrence: Recurrence): string {
  const rule = RRule.optionsToString({
    freq: ruleFrequencies[recurrence.frequency],
    interval: recurrence.interval,
    byweekday: recurrence.byWeekday?.map((weekday) => ruleWeekdays[weekday]) ?? null,
    bymonthday: recurrence.byMonthDay ?? null,
    bysetpos: recurrence.bySetPosition ?? null,
    count: recurrence.count ?? null,
    wkst: recurrence.weekStartsOn === undefined ? null : ruleWeekdays[recurrence.weekStartsOn],
  });
  const until = recurrence.until === undefined ? "" : `;UNTIL=${stampOf(recurrence.until)}`;
  return [`${rule}${until}`, ...(recurrence.exceptionDates ?? []).map(exceptionLineOf)].join("\n");
}
