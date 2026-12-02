import {
  Calendar,
  ViewKind,
  getVisibleRange,
  type CalendarEventChange,
  type CalendarEventDelete,
  type NewCalendarEvent,
  type VisibleRange,
} from "@cutecode/calendar/calendar";
import {
  useLoaderData,
  useNavigation,
  useRevalidator,
  useSearchParams,
  type ClientLoaderFunctionArgs,
} from "react-router";

import {
  fetchEvents,
  noEvents,
  patchEvent,
  postEvent,
  removeEvent,
  type RangeQuery,
} from "../../live/events-client";

function rangeOf(url: string): RangeQuery {
  const params = new URL(url).searchParams;
  const fallback = getVisibleRange();
  return {
    startStr: params.get("start") ?? fallback.startStr,
    endStr: params.get("end") ?? fallback.endStr,
  };
}

function shownDateOf(searchParams: URLSearchParams): string | undefined {
  return searchParams.get("start") ?? undefined;
}

export async function clientLoader({ request }: ClientLoaderFunctionArgs) {
  return fetchEvents(rangeOf(request.url), request.signal);
}

export function HydrateFallback() {
  const [searchParams] = useSearchParams();
  return (
    <Calendar
      defaultDate={shownDateOf(searchParams)}
      defaultView={ViewKind.Week}
      events={noEvents}
      loading
    />
  );
}

export default function CalendarRoute() {
  const events = useLoaderData<typeof clientLoader>();
  const navigation = useNavigation();
  const revalidator = useRevalidator();
  const [searchParams, setSearchParams] = useSearchParams();

  const showRange = (range: VisibleRange) => {
    setSearchParams(
      { start: range.startStr, end: range.endStr },
      { replace: true, preventScrollReset: true },
    );
  };

  const saveChange = async (change: CalendarEventChange) => {
    await patchEvent(change);
    await revalidator.revalidate();
  };

  const addEvent = async (event: NewCalendarEvent) => {
    await postEvent(event);
    await revalidator.revalidate();
  };

  const deleteEvent = (deletion: CalendarEventDelete) => {
    removeEvent(deletion).then(revalidator.revalidate, () => undefined);
  };

  return (
    <Calendar
      defaultDate={shownDateOf(searchParams)}
      defaultView={ViewKind.Week}
      events={events}
      loading={navigation.state === "loading"}
      onEventChange={saveChange}
      onEventCreate={addEvent}
      onEventDelete={deleteEvent}
      onRangeChange={showRange}
    />
  );
}
