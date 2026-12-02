"use client";

import { widgetExampleTasks } from "../shared/example-data";
import { WidgetExample, type WidgetVariantProps } from "../shared/example";
import { UpNextWidget } from "./index";

function UpNextWidgetExample({ variant }: WidgetVariantProps) {
  return (
    <WidgetExample variant={variant}>
      {(props, state) => (
        <UpNextWidget {...props} tasks={widgetExampleTasks(state)} />
      )}
    </WidgetExample>
  );
}

export { UpNextWidgetExample };
