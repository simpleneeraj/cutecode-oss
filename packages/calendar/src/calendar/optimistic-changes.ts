import { applyEventChange } from "../event";
import type { CalendarEvent, ChangeApplier, EventChange, Instant } from "../types";
import type { CalendarEventInput } from "./props";

export enum SaveState {
  Pending = "pending",
  Saved = "saved",
}

export enum OptimisticKind {
  Move = "move",
  Edit = "edit",
  Create = "create",
}

export type OptimisticEdit =
  | { kind: OptimisticKind.Move; change: EventChange }
  | { kind: OptimisticKind.Edit; event: CalendarEvent }
  | { kind: OptimisticKind.Create; event: CalendarEvent; input: CalendarEventInput };

export type OptimisticChange = OptimisticEdit & {
  id: string;
  state: SaveState;
  basis: CalendarEventInput[];
  madeAt: Instant;
};

export function pendingChange(id: string, edit: OptimisticEdit, basis: CalendarEventInput[], madeAt: Instant): OptimisticChange {
  return { ...edit, id, state: SaveState.Pending, basis, madeAt };
}

function isShown(change: OptimisticChange, events: CalendarEventInput[]): boolean {
  if (change.basis === events) {
    return true;
  }
  return change.state === SaveState.Pending && change.kind !== OptimisticKind.Create;
}

export function shownChanges(changes: OptimisticChange[], events: CalendarEventInput[]): OptimisticChange[] {
  return changes.filter((change) => isShown(change, events));
}

export function createdInputsOf(changes: OptimisticChange[]): CalendarEventInput[] {
  return changes.flatMap((change) => (change.kind === OptimisticKind.Create ? [change.input] : []));
}

export function settleChange(changes: OptimisticChange[], id: string): OptimisticChange[] {
  return changes.map((change) => (change.id === id ? { ...change, state: SaveState.Saved } : change));
}

export function dropChange(changes: OptimisticChange[], id: string): OptimisticChange[] {
  return changes.filter((change) => change.id !== id);
}

function withChange(events: CalendarEvent[], optimistic: OptimisticChange, applyChange: ChangeApplier): CalendarEvent[] {
  switch (optimistic.kind) {
    case OptimisticKind.Move:
      return applyChange(events, optimistic.change, optimistic.madeAt);
    case OptimisticKind.Edit:
      return events.map((event) => (event.id === optimistic.event.id ? optimistic.event : event));
    case OptimisticKind.Create:
      return [...events, optimistic.event];
  }
}

export function eventsWithChanges(
  events: CalendarEvent[],
  changes: OptimisticChange[],
  applyChange: ChangeApplier = applyEventChange,
): CalendarEvent[] {
  let shown = events;
  for (const optimistic of changes) {
    shown = withChange(shown, optimistic, applyChange);
  }
  return shown;
}
