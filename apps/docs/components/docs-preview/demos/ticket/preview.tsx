import { Ticket } from "@cutecode/ui/tactile/ticket";
import { Tone } from "@cutecode/ui/tactile/tone";

export function TicketPreview() {
  return (
    <Ticket code="CUTE2026" stub="Admit one" tone={Tone.Accent}>
      Launch party
    </Ticket>
  );
}
