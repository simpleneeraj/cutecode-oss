import { Ticket } from "@cutecode/ui/tactile/ticket";
import { Tone } from "@cutecode/ui/tactile/tone";
import { Fragment } from "react";

export function TicketTones() {
  return (
    <Fragment>
      <Ticket code="NEUTRAL1" stub="Admit one" tone={Tone.Neutral}>
        Neutral
      </Ticket>
      <Ticket code="GRAY0002" stub="Admit one" tone={Tone.Gray}>
        Gray
      </Ticket>
      <Ticket code="ACCENT03" stub="Admit one" tone={Tone.Accent}>
        Accent
      </Ticket>
    </Fragment>
  );
}
