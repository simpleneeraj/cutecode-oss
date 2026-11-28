import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { occurrencesInRange } from "@cutecode/calendar/event";
import { makeEvent, testZones } from "@cutecode/calendar/testing";
import { OccurrenceKind, type OccurrenceExpander } from "@cutecode/calendar/types";

describe("free core contract", () => {
  it("accepts an expander plugged in from Pro", () => {
    const expandTwice: OccurrenceExpander = (events) =>
      events.flatMap((event) => [
        {
          kind: OccurrenceKind.AllDay,
          key: `${event.id}@1`,
          event,
          originalStart: event.start,
          startDate: "2026-11-18",
          endDate: "2026-11-19",
        },
        {
          kind: OccurrenceKind.AllDay,
          key: `${event.id}@2`,
          event,
          originalStart: event.start,
          startDate: "2026-11-25",
          endDate: "2026-11-26",
        },
      ]);
    const context = {
      range: { start: Date.UTC(2026, 10, 15, 8), end: Date.UTC(2026, 10, 22, 8) },
      dates: { start: "2026-11-15", end: "2026-11-22" },
      timeZone: testZones.losAngeles,
    };
    expect(occurrencesInRange([makeEvent()], context, expandTwice).map((occurrence) => occurrence.key)).toEqual([
      "design-crit@1",
    ]);
  });
});

const calendarImport = /from "(@cutecode\/calendar\/[^"]+)"/g;

function sourceFilesIn(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    return entry.isDirectory() ? sourceFilesIn(full) : [full];
  });
}

describe("pro plugins", () => {
  it("import only public calendar entries", () => {
    const manifest: { exports: Record<string, string> } = JSON.parse(
      readFileSync(path.join(import.meta.dirname, "../../calendar/package.json"), "utf8"),
    );
    const publicEntries = new Set(Object.keys(manifest.exports).map((key) => key.replace(/^\./, "@cutecode/calendar")));
    const imports = sourceFilesIn(path.join(import.meta.dirname, "plugins")).flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(calendarImport)].map((match) => match[1]),
    );
    expect(imports.length).toBeGreaterThan(0);
    expect(imports.filter((entry) => entry === undefined || !publicEntries.has(entry))).toEqual([]);
  });
});
