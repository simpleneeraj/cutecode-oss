import { addDays, daysInMonth, plainDateOf, weekdayOf } from "../../time";
import { Weekday, type DateRange, type PlainDate } from "../../types";

export enum HolidayRegion {
  UnitedStates = "us",
  UnitedKingdom = "gb",
  Germany = "de",
}

export enum HolidayRuleKind {
  Fixed = "fixed",
  Nth = "nth",
}

export type HolidayRule = { name: string; month: number } & (
  | { kind: HolidayRuleKind.Fixed; day: number }
  | { kind: HolidayRuleKind.Nth; weekday: Weekday; nth: number }
);

export type Holiday = {
  date: PlainDate;
  name: string;
};

const lastWeek = -1;

const daysInWeek = 7;

export const holidayRules: Record<HolidayRegion, HolidayRule[]> = {
  [HolidayRegion.UnitedStates]: [
    { name: "New Year's Day", month: 1, kind: HolidayRuleKind.Fixed, day: 1 },
    { name: "Martin Luther King Jr. Day", month: 1, kind: HolidayRuleKind.Nth, weekday: Weekday.Monday, nth: 3 },
    { name: "Presidents' Day", month: 2, kind: HolidayRuleKind.Nth, weekday: Weekday.Monday, nth: 3 },
    { name: "Memorial Day", month: 5, kind: HolidayRuleKind.Nth, weekday: Weekday.Monday, nth: lastWeek },
    { name: "Juneteenth", month: 6, kind: HolidayRuleKind.Fixed, day: 19 },
    { name: "Independence Day", month: 7, kind: HolidayRuleKind.Fixed, day: 4 },
    { name: "Labor Day", month: 9, kind: HolidayRuleKind.Nth, weekday: Weekday.Monday, nth: 1 },
    { name: "Columbus Day", month: 10, kind: HolidayRuleKind.Nth, weekday: Weekday.Monday, nth: 2 },
    { name: "Veterans Day", month: 11, kind: HolidayRuleKind.Fixed, day: 11 },
    { name: "Thanksgiving", month: 11, kind: HolidayRuleKind.Nth, weekday: Weekday.Thursday, nth: 4 },
    { name: "Christmas Day", month: 12, kind: HolidayRuleKind.Fixed, day: 25 },
  ],
  [HolidayRegion.UnitedKingdom]: [
    { name: "New Year's Day", month: 1, kind: HolidayRuleKind.Fixed, day: 1 },
    { name: "Early May bank holiday", month: 5, kind: HolidayRuleKind.Nth, weekday: Weekday.Monday, nth: 1 },
    { name: "Spring bank holiday", month: 5, kind: HolidayRuleKind.Nth, weekday: Weekday.Monday, nth: lastWeek },
    { name: "Summer bank holiday", month: 8, kind: HolidayRuleKind.Nth, weekday: Weekday.Monday, nth: lastWeek },
    { name: "Christmas Day", month: 12, kind: HolidayRuleKind.Fixed, day: 25 },
    { name: "Boxing Day", month: 12, kind: HolidayRuleKind.Fixed, day: 26 },
  ],
  [HolidayRegion.Germany]: [
    { name: "Neujahr", month: 1, kind: HolidayRuleKind.Fixed, day: 1 },
    { name: "Tag der Arbeit", month: 5, kind: HolidayRuleKind.Fixed, day: 1 },
    { name: "Tag der Deutschen Einheit", month: 10, kind: HolidayRuleKind.Fixed, day: 3 },
    { name: "1. Weihnachtstag", month: 12, kind: HolidayRuleKind.Fixed, day: 25 },
    { name: "2. Weihnachtstag", month: 12, kind: HolidayRuleKind.Fixed, day: 26 },
  ],
};

function nthWeekday(year: number, month: number, weekday: Weekday, nth: number): PlainDate {
  const isLast = nth === lastWeek;
  const anchor = plainDateOf(year, month, isLast ? daysInMonth(year, month) : 1);
  const step = isLast ? -1 : 1;
  let date = anchor;
  while (weekdayOf(date) !== weekday) {
    date = addDays(date, step);
  }
  return isLast ? date : addDays(date, (nth - 1) * daysInWeek);
}

export function holidayDate(rule: HolidayRule, year: number): PlainDate {
  if (rule.kind === HolidayRuleKind.Fixed) {
    return plainDateOf(year, rule.month, rule.day);
  }
  return nthWeekday(year, rule.month, rule.weekday, rule.nth);
}

function yearsOf(range: DateRange): number[] {
  const first = Number(range.start.slice(0, 4));
  const last = Number(range.end.slice(0, 4));
  return Array.from({ length: last - first + 1 }, (_, index) => first + index);
}

export function holidaysIn(region: HolidayRegion, range: DateRange): Holiday[] {
  return yearsOf(range)
    .flatMap((year) => holidayRules[region].map((rule) => ({ date: holidayDate(rule, year), name: rule.name })))
    .filter((holiday) => holiday.date >= range.start && holiday.date < range.end);
}
