"use client";

import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { WeekGlanceWidget } from "./index";

function WeekGlanceWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props) => <WeekGlanceWidget {...props} />}
    </WidgetExample>
  );
}

export { WeekGlanceWidgetExample };
