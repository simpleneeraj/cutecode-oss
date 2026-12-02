"use client";

import type { ReactNode } from "react";

import { stageFitStyles } from "./style";
import { useStageFit } from "./use-stage-fit";

type StageFitProps = {
  children: ReactNode;
};

const styles = stageFitStyles();

export function StageFit({ children }: StageFitProps) {
  const { measure, style } = useStageFit();

  return (
    <div className={styles.box()} ref={measure} style={style}>
      <div className={styles.content()}>{children}</div>
    </div>
  );
}
