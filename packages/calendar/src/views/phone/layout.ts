import { dragSettingsOf } from "../../drag";
import { weekInfo } from "../../locale";
import { isWeekend } from "../../range";
import { addDays, dateOf, milliseconds, parseClockTime, startOfWeek, toInstant, toWallClock } from "../../time";
import {
  TextDirection,
  ViewKind,
  type Instant,
  type InstantRange,
  type PlainDate,
  type ViewSettings,
} from "../../types";
import { weekStrip, type WeekStripDay } from "../../widgets";
import { HourZoom } from "../../parts/time-grid/props";

export const phoneLayout = {
  landscapeDays: 5,
  tabs: [ViewKind.Day, ViewKind.Month, ViewKind.Agenda],
  listTabs: [ViewKind.Month, ViewKind.Agenda],
};

const weekLength = 7;

const swipeThreshold = {
  distance: 60,
  velocity: 500,
};

const newEventDefaults = {
  durationMinutes: 60,
  clock: "09:00",
};

export function phoneStripDays(anchor: PlainDate, settings: ViewSettings, now: Instant | null): WeekStripDay[] {
  if (now === null) {
    return weekStrip(anchor, settings, anchor).map((day) => ({ ...day, today: false, past: false }));
  }
  return weekStrip(anchor, settings, dateOf(now, settings.timeZone));
}

export function workWeekStart(anchor: PlainDate, settings: ViewSettings): PlainDate {
  const { weekend } = weekInfo(settings.locale);
  const weekStart = startOfWeek(anchor, settings.weekStartsOn);
  const days = Array.from({ length: weekLength }, (_, index) => addDays(weekStart, index));
  return days.find((date) => !isWeekend(date, weekend)) ?? weekStart;
}

export function landscapeDateOf(date: PlainDate, shownStart: PlainDate, settings: ViewSettings): PlainDate {
  const shownEnd = addDays(shownStart, phoneLayout.landscapeDays - 1);
  const isPastEnd = date > shownEnd && date < addDays(shownStart, weekLength);
  if (isPastEnd) {
    return workWeekStart(addDays(shownStart, weekLength), settings);
  }
  const isBeforeStart = date < shownStart && date > addDays(shownEnd, -weekLength);
  if (isBeforeStart) {
    return workWeekStart(addDays(shownStart, -weekLength), settings);
  }
  return date;
}

export function phoneTabsOf(views: ViewKind[]): ViewKind[] {
  return phoneLayout.tabs.filter((view) => views.includes(view));
}

export function phoneTabOf(view: ViewKind): ViewKind {
  return phoneLayout.listTabs.includes(view) ? view : ViewKind.Day;
}

export function swipeStep(offset: number, velocity: number, direction: TextDirection): number {
  const isSwipe = Math.abs(offset) > swipeThreshold.distance || Math.abs(velocity) > swipeThreshold.velocity;
  if (!isSwipe) {
    return 0;
  }
  const towardStart = offset < 0 ? 1 : -1;
  return direction === TextDirection.RightToLeft ? -towardStart : towardStart;
}

function nextSnap(now: Instant, timeZone: string, step: number): Instant {
  const wall = toWallClock(now, timeZone);
  return toInstant({ date: wall.date, minute: Math.ceil(wall.minute / step) * step }, timeZone);
}

export function newEventRange(date: PlainDate, settings: ViewSettings, now: Instant | null, step?: number): InstantRange {
  const isToday = now !== null && dateOf(now, settings.timeZone) === date;
  const clock = parseClockTime(settings.workingHours?.start ?? newEventDefaults.clock);
  const snapMinutes = dragSettingsOf(step).createSnapMinutes;
  const start = isToday ? nextSnap(now, settings.timeZone, snapMinutes) : toInstant({ date, minute: clock }, settings.timeZone);
  return { start, end: start + newEventDefaults.durationMinutes * milliseconds.minute };
}

const zoomOrder = [HourZoom.Compact, HourZoom.Regular, HourZoom.Spacious];

const pinchThreshold = {
  grow: 1.25,
  shrink: 0.8,
};

function pinchStep(scale: number): number {
  if (scale >= pinchThreshold.grow) {
    return 1;
  }
  if (scale <= pinchThreshold.shrink) {
    return -1;
  }
  return 0;
}

export type ZoomChoice = {
  given: HourZoom;
  value: HourZoom;
};

export function chosenZoom(choice: ZoomChoice, given: HourZoom): HourZoom {
  return choice.given === given ? choice.value : given;
}

export function pinchedZoom(zoom: HourZoom, scale: number): HourZoom {
  const index = zoomOrder.indexOf(zoom) + pinchStep(scale);
  return zoomOrder[Math.min(Math.max(index, 0), zoomOrder.length - 1)] ?? zoom;
}
