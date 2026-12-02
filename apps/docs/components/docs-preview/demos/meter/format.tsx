import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@cutecode/ui/components/meter";

export function MeterFormat() {
  return (
    <Meter format={{ style: "currency", currency: "USD" }} locale="en-US" max={50} value={32}>
      <MeterLabel>Budget used</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}
