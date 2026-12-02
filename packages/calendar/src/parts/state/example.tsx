"use client";

import { useState } from "react";

import {
  Calendar,
  CalendarStatusKind,
  ViewKind,
  type CalendarEventInput,
  type CalendarStatus,
} from "../../calendar";
import { makeEvent, testZones } from "../../testing";

type CalendarStatesExampleProps = {
  variant?: CalendarStatusKind;
};

const yours = makeEvent({
  id: "crit",
  title: "Design crit",
  start: "2026-11-19T11:00:00-08:00",
  end: "2026-11-19T12:00:00-08:00",
});

const theirs = {
  ...yours,
  start: "2026-11-19T14:00:00-08:00",
  end: "2026-11-19T15:00:00-08:00",
  version: 2,
};

const stateEvents: CalendarEventInput[] = [
  { id: yours.id, title: yours.title, start: yours.start, end: yours.end },
  {
    id: "standup",
    title: "Standup",
    start: "2026-11-18T09:00:00-08:00",
    end: "2026-11-18T09:15:00-08:00",
  },
  {
    id: "lunch",
    title: "Team lunch",
    start: "2026-11-20T12:00:00-08:00",
    end: "2026-11-20T13:00:00-08:00",
  },
];

const stateViews = [ViewKind.Week];

function statusFor(
  kind: CalendarStatusKind,
  onSettle: () => void,
): CalendarStatus {
  if (kind === CalendarStatusKind.Offline) {
    return { kind, pendingEventIds: [yours.id] };
  }
  if (kind === CalendarStatusKind.Conflict) {
    const ask = {
      conflict: { yours, theirs },
      isSaving: false,
      onResolve: onSettle,
      onDismiss: onSettle,
    };
    return { kind, ask };
  }
  return { kind: CalendarStatusKind.Ready };
}

function CalendarStatesExample({
  variant = CalendarStatusKind.Offline,
}: CalendarStatesExampleProps) {
  const [kind, setKind] = useState(variant);

  return (
    <Calendar
      defaultDate="2026-11-18"
      events={stateEvents}
      locale="en-US"
      now="2026-11-18T14:20:00-08:00"
      status={statusFor(kind, () => setKind(CalendarStatusKind.Ready))}
      timeZone={testZones.losAngeles}
      views={stateViews}
    />
  );
}

export { CalendarStatesExample };
