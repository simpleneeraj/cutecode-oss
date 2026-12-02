import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@cutecode/ui/components/progress";

export function ProgressFormat() {
  return (
    <Progress format={{ style: "unit", unit: "megabyte" }} locale="en-US" max={50} value={32}>
      <ProgressLabel>Downloaded</ProgressLabel>
      <ProgressValue />
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </Progress>
  );
}
