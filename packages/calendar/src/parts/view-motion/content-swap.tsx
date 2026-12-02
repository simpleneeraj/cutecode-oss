"use client";

import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, useState } from "react";

import { viewSwitchMotion } from "./presets";
import { contentSwapStyles } from "./style";

type ContentSwapProps = {
  swapKey: string;
  children: ReactNode;
};

function ContentSwap({ swapKey, children }: ContentSwapProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [mountedKey] = useState(swapKey);
  const isStill = reduceMotion || swapKey === mountedKey;

  return (
    <motion.div
      key={swapKey}
      animate={viewSwitchMotion.animate}
      className={contentSwapStyles()}
      initial={isStill ? false : viewSwitchMotion.initial}
      transition={viewSwitchMotion.transition}
    >
      {children}
    </motion.div>
  );
}

export { ContentSwap };
