"use client";

import { motion as motionTokens } from "@cutecode/ui/tokens/motion";
import { motion, useReducedMotion } from "motion/react";

import { progressRingStyles } from "./style";

type ProgressRingProps = {
  progress: number;
  label: string;
  spoken: string;
};

const ring = {
  center: 18,
  radius: 15.5,
};

const still = { duration: 0 };

const styles = progressRingStyles();

function ProgressRing({ progress, label, spoken }: ProgressRingProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const hasProgress = progress > 0;
  const shown = { pathLength: progress, opacity: hasProgress ? 1 : 0 };

  return (
    <div aria-label={spoken} className={styles.root()} role="img">
      <svg aria-hidden="true" className={styles.svg()} viewBox="0 0 36 36">
        <circle className={styles.track()} cx={ring.center} cy={ring.center} r={ring.radius} />
        <motion.circle
          animate={shown}
          className={styles.fill()}
          cx={ring.center}
          cy={ring.center}
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          r={ring.radius}
          strokeLinecap="round"
          transition={reduceMotion ? still : motionTokens.springGentle}
        />
      </svg>
      <span aria-hidden="true" className={styles.center()}>
        {label}
      </span>
    </div>
  );
}

export { ProgressRing };
