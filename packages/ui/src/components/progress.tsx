"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { motion, type Transition, useReducedMotion } from "motion/react";

import { cn } from "../lib/cn";
import { meterClassNames } from "./meter";

function Progress({ className, children, ...props }: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root className={cn("flex w-full flex-col gap-2", className)} data-slot="progress" {...props}>
      {children ? (
        children
      ) : (
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      )}
    </ProgressPrimitive.Root>
  );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-density-subheadline font-medium text-foreground", className)}
      data-slot="progress-label"
      {...props}
    />
  );
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track className={cn(meterClassNames.track, className)} data-slot="progress-track" {...props} />
  );
}

const sweepTransition = { duration: 1.4, ease: "easeInOut", repeat: Infinity } satisfies Transition;

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  const isReducedMotion = useReducedMotion();
  const sweep = isReducedMotion ? undefined : { x: ["-100%", "300%"] };

  return (
    <ProgressPrimitive.Indicator
      className={cn(meterClassNames.indicator, className)}
      data-slot="progress-indicator"
      render={(indicatorProps, state) =>
        state.status === "indeterminate" ? (
          <motion.div
            animate={sweep}
            className={cn(indicatorProps.className, "h-full w-1/3")}
            data-slot="progress-indicator"
            transition={sweepTransition}
          />
        ) : (
          <div {...indicatorProps} />
        )
      }
      {...props}
    />
  );
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn("text-density-subheadline text-foreground tabular-nums", className)}
      data-slot="progress-value"
      {...props}
    />
  );
}

export { Progress, ProgressLabel, ProgressTrack, ProgressIndicator, ProgressValue, ProgressPrimitive };
