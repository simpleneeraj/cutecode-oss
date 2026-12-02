import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack } from "@cutecode/ui/components/progress";

export function ProgressIndeterminate() {
  return (
    <Progress value={null}>
      <ProgressLabel>Preparing export</ProgressLabel>
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  );
}
