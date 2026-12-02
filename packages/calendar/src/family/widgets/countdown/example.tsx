"use client";

import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { CountdownWidget } from "./index";

function CountdownWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props) => <CountdownWidget {...props} />}
    </WidgetExample>
  );
}

export { CountdownWidgetExample };
