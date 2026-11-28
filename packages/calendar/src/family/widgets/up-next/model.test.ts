import { describe, expect, it } from "vitest";
import { instantAt, makeCalendar, makeEvent, testZones } from "../../../testing";
import { TaskGlyph, TaskPeriod, TaskStatus, type Task } from "../../task-agenda/task";
import { widgetDay } from "../shared/model";
import { costOf, fitColumns, upNextItems, UpNextKind, upNextLayout, type UpNextItem } from "./model";

const zone = testZones.losAngeles;
const calendars = [makeCalendar()];

function at(id: string, date: string, hour: string, location?: string) {
  return makeEvent({ id, location, start: `${date}T${hour}:00:00-08:00`, end: `${date}T${hour}:30:00-08:00` });
}

function task(id: string, date: string, status = TaskStatus.Todo): Task {
  return { id, title: id, date, status, time: "09:00", period: TaskPeriod.Workload, glyph: TaskGlyph.Notes };
}

function kindsOf(column: UpNextItem[] | undefined): UpNextKind[] {
  return (column ?? []).map((item) => item.kind);
}

const events = [
  at("crit", "2026-11-18", "10", "https://meet.google.com/abc"),
  at("lunch", "2026-11-18", "12", "Atlas"),
  at("standup", "2026-11-19", "09"),
];
const tasks = [task("reply", "2026-11-18"), task("done", "2026-11-18", TaskStatus.Done), task("demo", "2026-11-19")];

function dayAt(clock: string, shown = events) {
  return widgetDay({ events: shown, calendars }, instantAt("2026-11-18", clock), zone);
}

describe("upNextItems", () => {
  it("lists open tasks then events for today and tomorrow", () => {
    const items = upNextItems(dayAt("09:00"), tasks);
    expect(items.map((item) => item.key)).toEqual([
      "heading",
      "task-reply",
      expect.stringContaining("crit"),
      expect.stringContaining("lunch"),
      "tomorrow",
      "task-demo",
      expect.stringContaining("standup"),
    ]);
    const crit = items.find((item) => item.kind === UpNextKind.Event);
    expect(crit).toMatchObject({ video: { host: "meet.google.com" }, place: "meet.google.com" });
  });

  it("says nothing else today once the day is done", () => {
    const items = upNextItems(dayAt("20:00"), [task("done", "2026-11-18", TaskStatus.Done)]);
    expect(items[1]).toMatchObject({ kind: UpNextKind.Note, text: "Nothing else today" });
  });

  it("says nothing planned on an empty day and skips an empty tomorrow", () => {
    const items = upNextItems(dayAt("09:00", []), []);
    expect(items.map((item) => item.kind)).toEqual([UpNextKind.Heading, UpNextKind.Note]);
    expect(items[1]).toMatchObject({ text: "Nothing planned today" });
  });
});

describe("fitColumns", () => {
  it("keeps everything when it fits", () => {
    const columns = fitColumns(upNextItems(dayAt("09:00"), tasks), upNextLayout);
    expect(columns.flat().some((item) => item.kind === UpNextKind.More)).toBe(false);
    expect(columns.flat()).toHaveLength(7);
  });

  it("moves a label to the next column with its first item", () => {
    const items: UpNextItem[] = [
      { kind: UpNextKind.Heading, key: "heading", date: "2026-11-18" },
      ...Array.from(
        { length: 9 },
        (_, index) =>
          ({ kind: UpNextKind.Task, key: `t${index}`, task: task(`t${index}`, "2026-11-18") }) satisfies UpNextItem,
      ),
      { kind: UpNextKind.Label, key: "tomorrow", text: "Tomorrow" },
      { kind: UpNextKind.Task, key: "next", task: task("next", "2026-11-19") },
    ];
    const columns = fitColumns(items, upNextLayout);
    expect(kindsOf(columns[0]).at(-1)).toBe(UpNextKind.Task);
    expect(kindsOf(columns[1])).toEqual([UpNextKind.Label, UpNextKind.Task]);
  });

  it("ends with a more line counting what did not fit", () => {
    const many = Array.from({ length: 12 }, (_, index) =>
      at(`e${index}`, "2026-11-18", String(10 + (index % 10)).padStart(2, "0")),
    );
    const items = upNextItems(dayAt("09:00", many), []);
    const columns = fitColumns(items, upNextLayout);
    const shownEvents = columns.flat().filter((item) => item.kind === UpNextKind.Event).length;
    const more = columns.at(-1)?.at(-1);
    expect(columns).toHaveLength(2);
    expect(more).toMatchObject({ kind: UpNextKind.More, count: 12 - shownEvents });
    const used = columns.map((column) => column.reduce((total, item) => total + costOf(item), 0));
    expect(used.every((total) => total <= upNextLayout.capacity)).toBe(true);
  });
});
