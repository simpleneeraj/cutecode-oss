import { milliseconds, minutes } from "../../../time";
import {
  OccurrenceKind,
  type EventOccurrence,
  type Instant,
  type TimedOccurrence,
  type ViewSettings,
} from "../../../types";

export enum CountdownPhase {
  Upcoming = "upcoming",
  Ongoing = "ongoing",
  Clear = "clear",
}

export type Countdown =
  | { phase: CountdownPhase.Clear; progress: number }
  | {
      phase: CountdownPhase.Upcoming | CountdownPhase.Ongoing;
      progress: number;
      remaining: string;
      occurrence: TimedOccurrence;
    };

export const countdownWindow = {
  minutes: minutes.hour,
};

const clear: Countdown = { phase: CountdownPhase.Clear, progress: 0 };

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function shortDuration(duration: number, locale: string): string {
  const minutesLeft = Math.max(1, Math.round(duration / milliseconds.minute));
  const isWithinHour = minutesLeft < minutes.hour;
  const unit = isWithinHour ? "minute" : "hour";
  const amount = isWithinHour ? minutesLeft : Math.round(minutesLeft / minutes.hour);
  return new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "narrow" }).format(amount);
}

function isTimed(occurrence: EventOccurrence): occurrence is TimedOccurrence {
  return occurrence.kind === OccurrenceKind.Timed;
}

export function countdownOf(upcoming: EventOccurrence[], now: Instant, settings: ViewSettings): Countdown {
  const next = upcoming.find(isTimed);
  if (next === undefined) {
    return clear;
  }
  const hasStarted = next.start <= now;
  if (hasStarted) {
    const progress = clamp((now - next.start) / Math.max(1, next.end - next.start));
    return {
      phase: CountdownPhase.Ongoing,
      progress,
      remaining: shortDuration(next.end - now, settings.locale),
      occurrence: next,
    };
  }
  const away = next.start - now;
  const progress = clamp(1 - away / (countdownWindow.minutes * milliseconds.minute));
  return {
    phase: CountdownPhase.Upcoming,
    progress,
    remaining: shortDuration(away, settings.locale),
    occurrence: next,
  };
}
