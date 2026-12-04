"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import { Ticket } from "@cutecode/ui/tactile/ticket";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { useState } from "react";

enum CheckInStatus {
  Waiting = "waiting",
  CheckedIn = "checked-in",
}

const checkInStates = {
  [CheckInStatus.Waiting]: {
    status: "Not checked in",
    action: "Check in guest",
    badgeVariant: "secondary",
    buttonVariant: "filled",
    nextStatus: CheckInStatus.CheckedIn,
    StatusIcon: ClockCircleIcon,
  },
  [CheckInStatus.CheckedIn]: {
    status: "Checked in",
    action: "Undo check-in",
    badgeVariant: "success",
    buttonVariant: "gray",
    nextStatus: CheckInStatus.Waiting,
    StatusIcon: CheckCircleIcon,
  },
} satisfies Record<
  CheckInStatus,
  {
    status: string;
    action: string;
    badgeVariant: "secondary" | "success";
    buttonVariant: "filled" | "gray";
    nextStatus: CheckInStatus;
    StatusIcon: typeof CheckCircleIcon;
  }
>;

function GuestStub() {
  return (
    <div className="flex min-w-0 flex-col">
      <span className="text-caption1 text-muted-foreground">Guest</span>
      <span className="truncate text-subheadline font-medium">Jordan Patel</span>
      <span className="truncate text-caption1 text-muted-foreground">General admission</span>
    </div>
  );
}

export function TicketCheckIn() {
  const [checkInStatus, setCheckInStatus] = useState(CheckInStatus.Waiting);
  const { status, action, badgeVariant, buttonVariant, nextStatus, StatusIcon } = checkInStates[checkInStatus];

  return (
    <div className="flex w-full max-w-80 min-w-0 flex-col items-center gap-3">
      <Ticket code="WS0419JP" stub={<GuestStub />} tone={Tone.Accent}>
        <div className="flex min-w-0 items-start justify-between gap-2">
          <span className="text-caption1 font-medium text-brand-ink">Workshop</span>
          <span role="status">
            <Badge variant={badgeVariant}>
              <StatusIcon aria-hidden="true" />
              {status}
            </Badge>
          </span>
        </div>
        <span className="text-title3 font-semibold">Design systems in practice</span>
        <span className="text-footnote text-muted-foreground">Sat, 19 April, 14:00 to 17:00</span>
      </Ticket>
      <Button onClick={() => setCheckInStatus(nextStatus)} variant={buttonVariant}>
        {action}
      </Button>
    </div>
  );
}
