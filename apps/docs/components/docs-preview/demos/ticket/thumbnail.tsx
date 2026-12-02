import { Ticket } from "@cutecode/ui/tactile/ticket";
import { Tone } from "@cutecode/ui/tactile/tone";

export function TicketThumbnail() {
  return (
    <Ticket code="CUTE2026" stub="Admit one" tone={Tone.Accent}>
      Launch party
    </Ticket>
  );
}
