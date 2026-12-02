"use client";

import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { SmallWidget } from "./index";

function SmallWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props) => <SmallWidget {...props} />}
    </WidgetExample>
  );
}

export { SmallWidgetExample };
