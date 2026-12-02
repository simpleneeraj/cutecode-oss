import type { ExampleId } from "@/components/calendar-docs/example-id";
import { ExamplePreview } from "@/components/calendar-docs/previews";

export function calendarThumbnailFor(id: ExampleId) {
  return function CalendarThumbnail() {
    return <ExamplePreview id={id} />;
  };
}
