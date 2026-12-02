"use client";

import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { MediumWidget } from "./index";

function MediumWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props) => <MediumWidget {...props} />}
    </WidgetExample>
  );
}

export { MediumWidgetExample };
