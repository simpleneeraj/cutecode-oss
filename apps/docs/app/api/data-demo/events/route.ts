import type { NextRequest } from "next/server";

import { ensureVisitorId, readVisitorId } from "@/lib/demo-visitor";
import {
  createEvent,
  deleteEvent,
  failureOf,
  listEvents,
  mockLimits,
  updateEvent,
  waitForLatency,
} from "@/lib/mock-calendar-api";
import { InputCheck, MockFailure, parseEventInput } from "@/lib/mock-calendar-input";

const noStore = { "Cache-Control": "no-store" };

function respond(body: unknown, status = 200): Response {
  return Response.json(body, { status, headers: noStore });
}

function problem(message: string, status: number): Response {
  return respond({ error: message }, status);
}

async function openRequest<VisitorId>(
  request: NextRequest,
  identifyVisitor: () => Promise<VisitorId>,
): Promise<VisitorId | Response> {
  await waitForLatency();
  const visitorId = await identifyVisitor();
  const isFailing = failureOf(request.nextUrl.searchParams.get("fail")) === MockFailure.Always;
  if (isFailing) {
    return problem("The demo server failed on purpose.", 500);
  }
  return visitorId;
}

async function readBody(request: NextRequest): Promise<unknown> {
  return request.json().catch(() => undefined);
}

export async function GET(request: NextRequest) {
  const visitorId = await openRequest(request, readVisitorId);
  if (visitorId instanceof Response) {
    return visitorId;
  }
  const { searchParams } = request.nextUrl;
  const start = new Date(searchParams.get("start") ?? "");
  const end = new Date(searchParams.get("end") ?? "");
  const isRangeValid = !Number.isNaN(start.getTime()) && end.getTime() > start.getTime();
  if (!isRangeValid) {
    return problem("Send start and end as dates, with end after start.", 400);
  }
  return respond(listEvents(visitorId, { start, end }));
}

export async function POST(request: NextRequest) {
  const visitorId = await openRequest(request, ensureVisitorId);
  if (visitorId instanceof Response) {
    return visitorId;
  }
  const parsed = parseEventInput(await readBody(request));
  if (parsed.check === InputCheck.Invalid) {
    return problem(parsed.problem, 400);
  }
  const created = createEvent(visitorId, parsed.fields);
  if (created === undefined) {
    return problem(`This demo keeps at most ${mockLimits.eventsPerVisitor} events. Delete one first.`, 409);
  }
  return respond(created, 201);
}

export async function PATCH(request: NextRequest) {
  const visitorId = await openRequest(request, ensureVisitorId);
  if (visitorId instanceof Response) {
    return visitorId;
  }
  const parsed = parseEventInput(await readBody(request));
  if (parsed.check === InputCheck.Invalid) {
    return problem(parsed.problem, 400);
  }
  const updated = updateEvent(visitorId, request.nextUrl.searchParams.get("id") ?? "", parsed.fields);
  if (updated === undefined) {
    return problem("No event with that id.", 404);
  }
  return respond(updated);
}

export async function DELETE(request: NextRequest) {
  const visitorId = await openRequest(request, ensureVisitorId);
  if (visitorId instanceof Response) {
    return visitorId;
  }
  const isDeleted = deleteEvent(visitorId, request.nextUrl.searchParams.get("id") ?? "");
  if (!isDeleted) {
    return problem("No event with that id.", 404);
  }
  return new Response(null, { status: 204, headers: noStore });
}
