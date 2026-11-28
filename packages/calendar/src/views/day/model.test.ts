import { describe, expect, it } from "vitest";

import { occurrencesInRange } from "../../event";
import { createLayoutRange } from "../../layout";
import { resolveSettings } from "../../locale";
import { BlockDensity } from "../../parts/event-block/appearance";
import { exampleCalendars, exampleDate, exampleOptions } from "../../parts/time-grid/example-data";
import { buildGridModel, GridLayout } from "../../parts/time-grid/model";
import { viewRange } from "../../range";
import { instantAt } from "../../testing";
import { FocusTarget, ViewKind, type CalendarEvent, type EventFocus, type Instant, type SlotFocus } from "../../types";
import { dayExampleEvents } from "./example-data";
import { dayRows, focusDayModel, spotlightOf, SpotlightKind } from "./model";

const settings = resolveSettings(exampleOptions);

const slot: SlotFocus = { target: FocusTarget.Slot, date: exampleDate, minute: 600, columnKey: "day" };

function dayModel(events: CalendarEvent[], now: Instant | null, date = exampleDate) {
  const range = viewRange(ViewKind.Day, date, settings);
  const occurrences = occurrencesInRange(events, { range: range.instants, dates: range.dates, timeZone: settings.timeZone });
  const layout = createLayoutRange()(occurrences, range, { maxColumns: 4, minimumMinutes: 17, hiddenCalendarIds: [] });
  const input = { range, settings, layout, occurrences, options: exampleOptions, calendars: exampleCalendars };
  const open = { earlier: false, later: false };
  return focusDayModel(buildGridModel({ ...input, selected: date, now, open }));
}

describe("focusDayModel", () => {
  it("switches to the single day layout with roomy blocks and a full date title", () => {
    const model = dayModel(dayExampleEvents, instantAt(exampleDate, "14:20"));
    expect(model.gridLayout).toBe(GridLayout.FocusDay);
    expect(model.blockView.density).toBe(BlockDensity.Roomy);
    expect(model.heading).toEqual({ title: "Wednesday, November 18", subtitle: "2026" });
  });

  it("starts the scroll at now, or at the first event on another day", () => {
    const today = dayModel(dayExampleEvents, instantAt(exampleDate, "14:20"));
    const nowOffset = today.columns[0]?.nowOffset;
    expect(today.scrollStart).toBe(nowOffset);
    const otherDay = dayModel(dayExampleEvents, instantAt("2026-11-17", "09:00"));
    expect(otherDay.scrollStart).not.toBeNull();
    expect(dayModel([], null).scrollStart).toBeNull();
  });
});

describe("spotlightOf", () => {
  it("shows what is happening now on today", () => {
    const model = dayModel(dayExampleEvents, instantAt(exampleDate, "14:20"));
    const spotlight = spotlightOf(dayRows(model), slot, model);
    expect(spotlight?.kind).toBe(SpotlightKind.Now);
    expect(spotlight?.occurrence.event.id).toBe("review");
  });

  it("shows the next event when nothing runs", () => {
    const model = dayModel(dayExampleEvents, instantAt(exampleDate, "15:10"));
    expect(spotlightOf(dayRows(model), slot, model)).toMatchObject({ kind: SpotlightKind.Next });
  });

  it("prefers the focused event", () => {
    const model = dayModel(dayExampleEvents, instantAt(exampleDate, "14:20"));
    const coffee = dayRows(model).find((row) => row.occurrence.event.id === "coffee");
    const focus: EventFocus = { ...slot, target: FocusTarget.Event, occurrenceKey: coffee?.occurrence.key ?? "" };
    expect(spotlightOf(dayRows(model), focus, model)).toMatchObject({ kind: SpotlightKind.Selected });
  });

  it("is empty once the day is over", () => {
    const model = dayModel(dayExampleEvents, instantAt("2026-11-19", "09:00"));
    expect(spotlightOf(dayRows(model), slot, model)).toBeNull();
  });
});
