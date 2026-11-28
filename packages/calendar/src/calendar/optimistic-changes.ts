import { applyEventChange } from "../event";
import type { CalendarEvent, ChangeApplier, EventChange, Instant } from "../types";
import type { CalendarEventInput } from "./props";

export enum SaveState {
  Pending = "pending",
  Saved = "saved",
}

export type OptimisticChange = {
  id: string;
  change: EventChange;
  state: SaveState;
  basis: CalendarEventInput[];
  madeAt: Instant;
};

export function pendingChange(id: string, change: EventChange, basis: CalendarEventInput[], madeAt: Instant): OptimisticChange {
  return { id, change, state: SaveState.Pending, basis, madeAt };
}

export function shownChanges(changes: OptimisticChange[], events: CalendarEventInput[]): OptimisticChange[] {
  return changes.filter((change) => change.state === SaveState.Pending || change.basis === events);
}

export function settleChange(changes: OptimisticChange[], id: string): OptimisticChange[] {
  return changes.map((change) => (change.id === id ? { ...change, state: SaveState.Saved } : change));
}

export function dropChange(changes: OptimisticChange[], id: string): OptimisticChange[] {
  return changes.filter((change) => change.id !== id);
}

export function eventsWithChanges(
  events: CalendarEvent[],
  changes: OptimisticChange[],
  applyChange: ChangeApplier = applyEventChange,
): CalendarEvent[] {
  let shown = events;
  for (const optimistic of changes) {
    shown = applyChange(shown, optimistic.change, optimistic.madeAt);
  }
  return shown;
}
