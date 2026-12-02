"use client";

import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { LargeWidget } from "./index";

function LargeWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props) => <LargeWidget {...props} />}
    </WidgetExample>
  );
}

export { LargeWidgetExample };
