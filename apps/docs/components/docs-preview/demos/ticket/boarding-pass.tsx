import { Ticket } from "@cutecode/ui/tactile/ticket";
import { Tone } from "@cutecode/ui/tactile/tone";
import { AirplaneIcon } from "@solar-icons/react/linear/airplane";

const flightDetails = [
  { label: "Flight", value: "CA 214" },
  { label: "Gate", value: "B12" },
  { label: "Boards", value: "7:40" },
];

function PassengerStub() {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex min-w-0 flex-col">
        <span className="text-caption1 text-muted-foreground">Passenger</span>
        <span className="truncate text-subheadline font-medium">Maya Chen</span>
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="text-caption1 text-muted-foreground">Seat</span>
        <span className="text-subheadline font-medium">14A</span>
      </div>
    </div>
  );
}

export function TicketBoardingPass() {
  return (
    <Ticket code="CA214Y14A" stub={<PassengerStub />} tone={Tone.Gray}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="text-title3 font-semibold">SFO</span>
          <span className="truncate text-caption1 text-muted-foreground">San Francisco</span>
        </div>
        <AirplaneIcon aria-hidden="true" className="size-5 shrink-0 rotate-90 text-muted-foreground" />
        <div className="flex min-w-0 flex-col items-end text-end">
          <span className="text-title3 font-semibold">JFK</span>
          <span className="truncate text-caption1 text-muted-foreground">New York</span>
        </div>
      </div>
      <dl className="grid grid-cols-3 gap-2">
        {flightDetails.map((detail) => (
          <div className="flex min-w-0 flex-col" key={detail.label}>
            <dt className="text-caption1 text-muted-foreground">{detail.label}</dt>
            <dd className="text-subheadline font-medium">{detail.value}</dd>
          </div>
        ))}
      </dl>
    </Ticket>
  );
}
