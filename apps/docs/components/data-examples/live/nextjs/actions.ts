"use server";

import type { CalendarEventData } from "@cutecode/calendar/calendar";

import { ensureVisitorId } from "@/lib/demo-visitor";
import {
  createEvent,
  deleteEvent,
  failureOf,
  updateEvent,
  waitForLatency,
} from "@/lib/mock-calendar-api";
import {
  InputCheck,
  MockFailure,
  parseEventInput,
  type EventFields,
} from "@/lib/mock-calendar-input";

async function openAction(failure: unknown): Promise<string> {
  await waitForLatency();
  const visitorId = await ensureVisitorId();
  const isFailing = failureOf(failure) === MockFailure.Always;
  if (isFailing) {
    throw new Error("The demo server failed on purpose.");
  }
  return visitorId;
}

function fieldsOrThrow(input: unknown): EventFields {
  const parsed = parseEventInput(input);
  if (parsed.check === InputCheck.Invalid) {
    throw new Error(parsed.problem);
  }
  return parsed.fields;
}

function idOrThrow(id: unknown): string {
  if (typeof id !== "string") {
    throw new Error("Send the event id as text.");
  }
  return id;
}

export async function updateEventAction(
  id: unknown,
  input: unknown,
  failure: unknown,
): Promise<CalendarEventData> {
  const visitorId = await openAction(failure);
  const updated = updateEvent(visitorId, idOrThrow(id), fieldsOrThrow(input));
  if (updated === undefined) {
    throw new Error("No event with that id.");
  }
  return updated;
}

export async function createEventAction(
  input: unknown,
  failure: unknown,
): Promise<CalendarEventData> {
  const visitorId = await openAction(failure);
  const created = createEvent(visitorId, fieldsOrThrow(input));
  if (created === undefined) {
    throw new Error("This demo is full. Delete an event first.");
  }
  return created;
}

export async function deleteEventAction(
  id: unknown,
  failure: unknown,
): Promise<void> {
  const visitorId = await openAction(failure);
  const isDeleted = deleteEvent(visitorId, idOrThrow(id));
  if (!isDeleted) {
    throw new Error("No event with that id.");
  }
}
