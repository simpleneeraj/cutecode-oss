import { addDays } from "../../../time";
import type { EventOccurrence, PlainDate } from "../../../types";
import { hasTasksOn, TaskFilter, tasksShown, type Task } from "../../task-agenda/task";
import { widgetCopy, type WidgetDay } from "../shared/model";
import { placeOf, videoLinkOf, type VideoLink } from "../shared/video-link";

export enum UpNextKind {
  Heading = "heading",
  Label = "label",
  Note = "note",
  Task = "task",
  Event = "event",
  More = "more",
}

export type UpNextEvent = {
  kind: UpNextKind.Event;
  key: string;
  occurrence: EventOccurrence;
  video: VideoLink | undefined;
  place: string | undefined;
};

export type UpNextItem =
  | { kind: UpNextKind.Heading; key: string; date: PlainDate }
  | { kind: UpNextKind.Label | UpNextKind.Note; key: string; text: string }
  | { kind: UpNextKind.Task; key: string; task: Task }
  | { kind: UpNextKind.More; key: string; count: number }
  | UpNextEvent;

export const upNextLayout = {
  capacity: 25,
  columns: 2,
};

const costs: Record<UpNextKind, number> = {
  [UpNextKind.Heading]: 6,
  [UpNextKind.Label]: 2,
  [UpNextKind.Note]: 2,
  [UpNextKind.Task]: 2,
  [UpNextKind.Event]: 4,
  [UpNextKind.More]: 2,
};

const eventDetailCost = 1;

const moreKey = "more";

export function costOf(item: UpNextItem): number {
  const hasDetail = item.kind === UpNextKind.Event && (item.video !== undefined || item.place !== undefined);
  return costs[item.kind] + (hasDetail ? eventDetailCost : 0);
}

function eventItem(occurrence: EventOccurrence): UpNextEvent {
  const video = videoLinkOf(occurrence.event);
  return { kind: UpNextKind.Event, key: occurrence.key, occurrence, video, place: placeOf(occurrence.event) };
}

function taskItem(task: Task): UpNextItem {
  return { kind: UpNextKind.Task, key: `task-${task.id}`, task };
}

function todayNote(day: WidgetDay, tasks: Task[]): string {
  const hadPlans = day.plannedCount > 0 || hasTasksOn(tasks, day.today);
  return hadPlans ? widgetCopy.nothingElse : widgetCopy.nothingPlanned;
}

export function upNextItems(day: WidgetDay, tasks: Task[]): UpNextItem[] {
  const tomorrow = addDays(day.today, 1);
  const todayItems = [...tasksShown(tasks, day.today, TaskFilter.Todo).map(taskItem), ...day.upcoming.map(eventItem)];
  const tomorrowItems = [
    ...tasksShown(tasks, tomorrow, TaskFilter.Todo).map(taskItem),
    ...day.tomorrowEvents.map(eventItem),
  ];
  const heading: UpNextItem = { kind: UpNextKind.Heading, key: "heading", date: day.today };
  const rest: UpNextItem[] =
    todayItems.length === 0 ? [{ kind: UpNextKind.Note, key: "note", text: todayNote(day, tasks) }] : todayItems;
  const label: UpNextItem = { kind: UpNextKind.Label, key: "tomorrow", text: widgetCopy.tomorrow };
  const later = tomorrowItems.length === 0 ? [] : [label, ...tomorrowItems];
  return [heading, ...rest, ...later];
}

function isCounted(item: UpNextItem): boolean {
  return item.kind === UpNextKind.Task || item.kind === UpNextKind.Event;
}

function neededFor(items: UpNextItem[], index: number): number {
  const item = items[index];
  const next = items[index + 1];
  if (item === undefined) {
    return 0;
  }
  const keepsNext = item.kind === UpNextKind.Label && next !== undefined;
  return costOf(item) + (keepsNext ? costOf(next) : 0);
}

function columnCost(column: UpNextItem[]): number {
  return column.reduce((total, item) => total + costOf(item), 0);
}

function withMore(columns: UpNextItem[][], hidden: UpNextItem[], capacity: number): UpNextItem[][] {
  const last = columns.at(-1) ?? [];
  const dropped = [...hidden];
  const moreCost = costs[UpNextKind.More];
  while (last.length > 0 && columnCost(last) + moreCost > capacity) {
    const removed = last.pop();
    if (removed !== undefined) {
      dropped.unshift(removed);
    }
  }
  while (last.at(-1)?.kind === UpNextKind.Label) {
    last.pop();
  }
  last.push({ kind: UpNextKind.More, key: moreKey, count: dropped.filter(isCounted).length });
  return columns;
}

export function fitColumns(items: UpNextItem[], layout: typeof upNextLayout): UpNextItem[][] {
  const columns: UpNextItem[][] = [[]];
  let used = 0;
  for (const [index, item] of items.entries()) {
    const needed = neededFor(items, index);
    const isFull = used + needed > layout.capacity;
    const canOpenColumn = columns.length < layout.columns;
    if (isFull && !canOpenColumn) {
      return withMore(columns, items.slice(index), layout.capacity);
    }
    if (isFull) {
      columns.push([]);
      used = 0;
    }
    columns.at(-1)?.push(item);
    used += costOf(item);
  }
  return columns;
}
