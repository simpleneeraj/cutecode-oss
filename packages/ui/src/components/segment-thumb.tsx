"use client";

import { motion, useReducedMotion } from "motion/react";

import { motion as motionTokens } from "../tokens/motion";

const instantTransition = { duration: 0 };

function SegmentThumb({ thumbId }: { thumbId?: string }) {
  const isReducedMotion = useReducedMotion();
  const transition = isReducedMotion ? instantTransition : motionTokens.springSnappy;

  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 rounded-density-control-inner bg-segment-thumb shadow-thumb"
      data-slot="segment-thumb"
      layoutId={thumbId}
      transition={transition}
    />
  );
}

export { SegmentThumb };
