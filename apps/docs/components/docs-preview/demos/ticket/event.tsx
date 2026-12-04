import { Ticket } from "@cutecode/ui/tactile/ticket";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";

function AttendeeStub() {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex min-w-0 flex-col">
        <span className="text-caption1 text-muted-foreground">Attendee</span>
        <span className="truncate text-subheadline font-medium">Maya Chen</span>
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="text-caption1 text-muted-foreground">Seat</span>
        <span className="text-subheadline font-medium">Row F, 12</span>
      </div>
    </div>
  );
}

export function TicketEvent() {
  return (
    <Ticket code="CC27F012" stub={<AttendeeStub />} tone={Tone.Accent}>
      <span className="text-caption1 font-medium text-brand-ink">Conference pass</span>
      <span className="text-title3 font-semibold">CuteConf 2027</span>
      <div className="flex flex-col gap-1 text-footnote text-muted-foreground">
        <span className="flex min-w-0 items-center gap-1.5">
          <CalendarIcon aria-hidden="true" className="size-4 shrink-0" />
          <span className="truncate">Thu, 18 March, doors at 9:00</span>
        </span>
        <span className="flex min-w-0 items-center gap-1.5">
          <MapPointIcon aria-hidden="true" className="size-4 shrink-0" />
          <span className="truncate">Pier 27, San Francisco</span>
        </span>
      </div>
    </Ticket>
  );
}
