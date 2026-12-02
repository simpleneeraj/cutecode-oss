import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@cutecode/ui/components/meter";

export function MeterRange() {
  return (
    <Meter max={500} min={100} value={350}>
      <MeterLabel>Words written</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}
