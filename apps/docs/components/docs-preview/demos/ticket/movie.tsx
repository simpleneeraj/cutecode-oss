import { Ticket } from "@cutecode/ui/tactile/ticket";
import { Tone } from "@cutecode/ui/tactile/tone";
import { ClapperboardPlayIcon } from "@solar-icons/react/linear/clapperboard-play";

const seatDetails = [
  { label: "Screen", value: "4" },
  { label: "Row", value: "H" },
  { label: "Seats", value: "7, 8" },
];

function OrderStub() {
  return (
    <div className="flex min-w-0 flex-col">
      <span className="text-caption1 text-muted-foreground">Order</span>
      <span className="truncate text-subheadline font-medium">2 adults</span>
      <span className="truncate text-caption1 text-muted-foreground">Paid $28.00</span>
    </div>
  );
}

export function TicketMovie() {
  return (
    <Ticket code="RX4H0708" stub={<OrderStub />} tone={Tone.Neutral}>
      <span className="flex min-w-0 items-center gap-1.5 text-caption1 font-medium text-muted-foreground">
        <ClapperboardPlayIcon aria-hidden="true" className="size-4 shrink-0" />
        <span className="truncate">Roxie Theater</span>
      </span>
      <span className="text-title3 font-semibold">The Long Summer</span>
      <span className="text-footnote text-muted-foreground">Fri, 12 June, 19:30</span>
      <dl className="grid grid-cols-3 gap-2">
        {seatDetails.map((detail) => (
          <div className="flex min-w-0 flex-col" key={detail.label}>
            <dt className="text-caption1 text-muted-foreground">{detail.label}</dt>
            <dd className="text-subheadline font-medium">{detail.value}</dd>
          </div>
        ))}
      </dl>
    </Ticket>
  );
}
