"use client";

import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { DateWidget } from "./index";

function DateWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props) => <DateWidget {...props} />}
    </WidgetExample>
  );
}

export { DateWidgetExample };
