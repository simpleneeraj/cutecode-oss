"use client";

import { Button } from "@cutecode/ui/components/button";
import { Ticket } from "@cutecode/ui/tactile/ticket";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { CopyCheckIcon } from "@solar-icons/react/linear/copy-check";
import { Fragment, useState } from "react";

const couponCode = "SPRING20";

enum CopyState {
  Idle = "idle",
  Copied = "copied",
  Failed = "failed",
}

const copyButtonText = {
  [CopyState.Idle]: "Copy code",
  [CopyState.Copied]: "Copied",
  [CopyState.Failed]: "Copy failed",
};

const copyAnnouncement = {
  [CopyState.Idle]: "",
  [CopyState.Copied]: "Code copied",
  [CopyState.Failed]: "Could not copy the code",
};

export function TicketCoupon() {
  const [copyState, setCopyState] = useState(CopyState.Idle);
  const isCopied = copyState === CopyState.Copied;

  function copyCode() {
    navigator.clipboard.writeText(couponCode).then(
      () => setCopyState(CopyState.Copied),
      () => setCopyState(CopyState.Failed),
    );
  }

  const stub = (
    <Fragment>
      <Button onClick={copyCode} size="sm" variant="gray">
        {isCopied ? <CopyCheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
        {copyButtonText[copyState]}
      </Button>
      <span className="sr-only" role="status">
        {copyAnnouncement[copyState]}
      </span>
    </Fragment>
  );

  return (
    <Ticket code={couponCode} stub={stub} tone={Tone.Neutral}>
      <span className="text-caption1 font-medium text-muted-foreground">Spring sale</span>
      <span className="text-title3 font-semibold">20% off your first year</span>
      <span className="text-footnote text-muted-foreground">
        Use the code at checkout on any yearly plan. Ends 31 March.
      </span>
    </Ticket>
  );
}
