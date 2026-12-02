"use client";

import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { MediumNotchWidget } from "./index";

function MediumNotchWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props) => <MediumNotchWidget {...props} />}
    </WidgetExample>
  );
}

export { MediumNotchWidgetExample };
