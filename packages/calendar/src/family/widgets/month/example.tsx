"use client";

import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { MonthWidget } from "./index";

function MonthWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props) => <MonthWidget {...props} />}
    </WidgetExample>
  );
}

export { MonthWidgetExample };
