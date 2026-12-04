"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps } from "react";

import { LoaderRing, LoaderRingTone, readLoopMotion, ringLoop } from "./loader-ring";

const spinnerClassNames = {
  root: "inline-flex shrink-0",
};

type SpinnerProps = ComponentProps<"svg">;

function Spinner(props: SpinnerProps) {
  const isReducedMotion = useReducedMotion() ?? false;

  return (
    <motion.span
      className={spinnerClassNames.root}
      data-slot="spinner"
      data-still={isReducedMotion ? "" : undefined}
      {...readLoopMotion(ringLoop, isReducedMotion)}
    >
      <LoaderRing
        aria-label="Loading"
        height="24"
        role="status"
        tone={LoaderRingTone.Current}
        width="24"
        {...props}
      />
    </motion.span>
  );
}

export { Spinner, type SpinnerProps };
