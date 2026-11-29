import { PluginCapability, ToolbarPlacement } from "@cutecode/calendar/plugins";
import { createTestContext } from "@cutecode/calendar/testing";
import { Attendance, ChangeSource, Frequency } from "@cutecode/calendar/types";
import { describe, expect, it } from "vitest";

import { eventOfDraft } from "./draft";
import { quickAdd, quickAddPluginId } from "./index";
import { openedAtOf } from "./open-state";

const attendees = [{ id: "sam", name: "Sam Lee", attendance: Attendance.Accepted }];

const draft = {
  calendarId: "team",
  title: "Lunch with Sam",
  start: "2026-11-19T12:00",
  end: "2026-11-19T13:00",
  allDay: false,
  timeZone: "America/Los_Angeles",
  location: "Cafe",
  notes: "Bring the deck",
  resourceIds: ["atlas"],
  attendees,
  recurrence: { frequency: Frequency.Weekly, interval: 1 },
  source: ChangeSource.QuickAdd,
};

describe("quick add plugin", () => {
  it("adds an inline toolbar button with write access", () => {
    const plugin = quickAdd();
    expect(plugin.manifest.id).toBe(quickAddPluginId);
    expect(plugin.manifest.capabilities).toEqual([PluginCapability.UiToolbar, PluginCapability.EventsWrite, PluginCapability.Commands]);
    const [toolbar] = plugin.contributes.toolbar ?? [];
    expect(toolbar?.placement).toBe(ToolbarPlacement.Inline);
    expect(toolbar?.load).toBeTypeOf("function");
  });

  it("keeps the calendar id and labels the button", () => {
    const { context } = createTestContext(quickAdd({ calendarId: "team" }));
    expect(context.settings.calendarId).toBe("team");
    expect(context.t("open")).toBe("Quick add");
  });

  it("loses write helpers when the host withholds events write", () => {
    const allowed = createTestContext(quickAdd()).context;
    const withheld = createTestContext(quickAdd(), { allowlist: { [quickAddPluginId]: [PluginCapability.UiToolbar] } }).context;
    expect(allowed.events?.update).toBeTypeOf("function");
    expect(withheld.events).toBeUndefined();
  });

  it("maps a parsed draft to a new calendar event", () => {
    expect(eventOfDraft(draft)).toEqual({
      title: "Lunch with Sam",
      start: "2026-11-19T12:00",
      end: "2026-11-19T13:00",
      allDay: false,
      calendarId: "team",
      location: "Cafe",
      description: "Bring the deck",
      rrule: { frequency: Frequency.Weekly, interval: 1 },
      resourceId: "atlas",
      attendees,
    });
    expect(eventOfDraft({ ...draft, calendarId: undefined }).calendarId).toBeUndefined();
  });

  it("opens the dialog from Mod+K", () => {
    const { context } = createTestContext(quickAdd());
    const [command] = quickAdd().contributes.commands ?? [];
    expect(command?.keys).toEqual(["mod", "k"]);
    expect(openedAtOf(context)).toBeNull();
    command?.run(context);
    expect(openedAtOf(context)).toBeTypeOf("number");
  });
});
