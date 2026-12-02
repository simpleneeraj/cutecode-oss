"use client";

import type { ReactNode } from "react";

import { widgetExampleProps } from "./example-data";
import { WidgetExampleState } from "./example-variants";
import type { WidgetProps } from "./props";
import { widgetExampleStyles } from "./style";

export type WidgetVariantProps = {
  variant?: WidgetExampleState;
};

type WidgetExampleProps = WidgetVariantProps & {
  children: (props: WidgetProps, state: WidgetExampleState) => ReactNode;
};

const styles = widgetExampleStyles();

function WidgetExample({
  variant = WidgetExampleState.Ready,
  children,
}: WidgetExampleProps) {
  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        {children(widgetExampleProps(variant), variant)}
      </div>
    </div>
  );
}

export { WidgetExample };
