import { groupAgenda, type AgendaRow } from "../../agenda";
import { formatDayLabel, formatPlainDate } from "../../locale";
import { BlockDensity } from "../../parts/event-block/appearance";
import { GridLayout, type GridModel } from "../../parts/time-grid/model";
import { addDays } from "../../time";
import { FocusTarget, OccurrenceKind, type EventOccurrence, type GridFocus } from "../../types";

export enum SpotlightKind {
  Selected = "selected",
  Now = "now",
  Next = "next",
  First = "first",
}

export type Spotlight = {
  kind: SpotlightKind;
  occurrence: EventOccurrence;
};

export const spotlightWords: Record<SpotlightKind, string> = {
  [SpotlightKind.Selected]: "Selected",
  [SpotlightKind.Now]: "Happening now",
  [SpotlightKind.Next]: "Up next",
  [SpotlightKind.First]: "First up",
};

export const dayCopy = {
  schedule: "Schedule",
  nothingPlanned: "Nothing planned",
  clickHint: "Click any time to add an event.",
  tapHint: "Tap any time to add an event.",
  events: (count: number) => (count === 1 ? "1 event" : `${count} events`),
  strip: "Days of the week",
};

function scrollStartOf(model: GridModel): number | null {
  const nowOffset = model.columns.find((column) => column.nowOffset !== null)?.nowOffset ?? null;
  if (nowOffset !== null) {
    return nowOffset;
  }
  const tops = model.columns.flatMap((column) => column.blocks.map((placement) => placement.top));
  return tops.length === 0 ? null : Math.min(...tops);
}

export function focusDayModel(model: GridModel): GridModel {
  const anchor = model.range.anchor;
  return {
    ...model,
    gridLayout: GridLayout.FocusDay,
    scrollStart: scrollStartOf(model),
    heading: {
      title: formatDayLabel(anchor, model.settings),
      subtitle: formatPlainDate(anchor, model.settings, { year: "numeric" }),
    },
    blockView: { ...model.blockView, density: BlockDensity.Roomy },
  };
}

export function dayRows(model: GridModel): AgendaRow[] {
  const date = model.range.anchor;
  const occurrences = [...model.occurrenceByKey.values()];
  const dates = { start: date, end: addDays(date, 1) };
  const now = model.blockView.now ?? Number.NEGATIVE_INFINITY;
  const [day] = groupAgenda(occurrences, dates, now, model.settings.timeZone);
  return day?.rows ?? [];
}

function focusedOccurrence(focus: GridFocus, model: GridModel): EventOccurrence | null {
  if (focus.target !== FocusTarget.Event) {
    return null;
  }
  return model.occurrenceByKey.get(focus.occurrenceKey) ?? null;
}

function timedSpotlight(occurrence: EventOccurrence, model: GridModel): Spotlight {
  const now = model.blockView.now;
  const isToday = model.columns.some((column) => column.isToday);
  const isTimed = occurrence.kind === OccurrenceKind.Timed;
  if (now === null || !isToday || !isTimed) {
    return { kind: SpotlightKind.First, occurrence };
  }
  const isNow = occurrence.start <= now;
  return { kind: isNow ? SpotlightKind.Now : SpotlightKind.Next, occurrence };
}

export function spotlightOf(rows: AgendaRow[], focus: GridFocus, model: GridModel): Spotlight | null {
  const focused = focusedOccurrence(focus, model);
  if (focused !== null) {
    return { kind: SpotlightKind.Selected, occurrence: focused };
  }
  const upcoming = rows.find((row) => !row.allDay && !row.past);
  return upcoming === undefined ? null : timedSpotlight(upcoming.occurrence, model);
}
