import { Textarea } from "@cutecode/ui/components/textarea";
import { Fragment } from "react";

export function TextareaSizes() {
  return (
    <Fragment>
      <Textarea aria-label="Small note" placeholder="Small" size="sm" />
      <Textarea aria-label="Default note" placeholder="Default" />
      <Textarea aria-label="Large note" placeholder="Large" size="lg" />
    </Fragment>
  );
}
