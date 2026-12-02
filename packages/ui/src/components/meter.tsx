"use client";

import { Meter as MeterPrimitive } from "@base-ui/react/meter";

import { cn } from "../lib/cn";

const meterClassNames = {
  track: "block h-2 w-full overflow-hidden rounded-full bg-muted",
  indicator: "rounded-full bg-brand transition-all duration-500 motion-reduce:transition-none",
};

function Meter({ className, children, ...props }: MeterPrimitive.Root.Props) {
  return (
    <MeterPrimitive.Root className={cn("flex w-full flex-col gap-2", className)} {...props}>
      {children ? (
        children
      ) : (
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      )}
    </MeterPrimitive.Root>
  );
}

function MeterLabel({ className, ...props }: MeterPrimitive.Label.Props) {
  return (
    <MeterPrimitive.Label
      className={cn("text-density-subheadline font-medium text-foreground", className)}
      data-slot="meter-label"
      {...props}
    />
  );
}

function MeterTrack({ className, ...props }: MeterPrimitive.Track.Props) {
  return <MeterPrimitive.Track className={cn(meterClassNames.track, className)} data-slot="meter-track" {...props} />;
}

function MeterIndicator({ className, ...props }: MeterPrimitive.Indicator.Props) {
  return (
    <MeterPrimitive.Indicator
      className={cn(meterClassNames.indicator, className)}
      data-slot="meter-indicator"
      {...props}
    />
  );
}

function MeterValue({ className, ...props }: MeterPrimitive.Value.Props) {
  return (
    <MeterPrimitive.Value
      className={cn("text-density-subheadline text-foreground tabular-nums", className)}
      data-slot="meter-value"
      {...props}
    />
  );
}

export { Meter, meterClassNames, MeterLabel, MeterTrack, MeterIndicator, MeterValue, MeterPrimitive };
