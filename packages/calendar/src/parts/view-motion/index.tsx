"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode, RefObject } from "react";

import { SwitchKind, viewSwitchMotion } from "./presets";
import { viewSwitchStyles } from "./style";

type ViewSwitchProps = {
  viewKey: string;
  kind: SwitchKind;
  surfaceRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
};

function ViewSwitch({ viewKey, kind, surfaceRef, children }: ViewSwitchProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const isMotionSwitch = kind === SwitchKind.Motion && !reduceMotion;
  const styles = viewSwitchStyles();

  return (
    <div ref={surfaceRef} className={styles.root()} data-slot="view-switch">
      <motion.div
        key={viewKey}
        animate={viewSwitchMotion.animate}
        className={styles.view()}
        initial={isMotionSwitch ? viewSwitchMotion.initial : false}
        transition={viewSwitchMotion.transition}
      >
        {children}
      </motion.div>
    </div>
  );
}

export { ViewSwitch };
