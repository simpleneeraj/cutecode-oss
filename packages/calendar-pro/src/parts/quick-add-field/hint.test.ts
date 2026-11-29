import { instantAt, makeSettings } from "@cutecode/calendar/testing";
import type { QuickAddContext, QuickAddParser } from "@cutecode/calendar/types";
import { beforeAll, describe, expect, it } from "vitest";

import { loadQuickAddParser } from "../../quick-add";
import { HintKind, hintCopy, hintOf, quickAddLimits } from "./hint";

let parse: QuickAddParser;

beforeAll(async () => {
  parse = await loadQuickAddParser();
});

const settings = makeSettings();

const context: QuickAddContext = { now: instantAt("2026-10-28", "10:00"), settings, calendarId: "work" };

function hintFor(text: string) {
  return hintOf({ text, result: parse(text, context), hasFailed: false, hasSaveFailed: false, settings });
}

describe("quick add hints", () => {
  it("shows an example when empty and waits while the parser loads", () => {
    expect(hintOf({ text: " ", result: null, hasFailed: false, hasSaveFailed: false, settings }).kind).toBe(HintKind.Example);
    expect(hintOf({ text: "Lunch", result: null, hasFailed: false, hasSaveFailed: false, settings }).kind).toBe(HintKind.Loading);
    expect(hintOf({ text: "Lunch", result: null, hasFailed: true, hasSaveFailed: false, settings }).kind).toBe(HintKind.Failed);
  });

  it("says where an event goes when the day or time is missing", () => {
    expect(hintFor("Lunch").kind).toBe(HintKind.MissingDayAndTime);
    expect(hintFor("Lunch Fri").kind).toBe(HintKind.MissingTime);
    expect(hintFor("Lunch 1pm")).toEqual({ kind: HintKind.MissingDay, text: "No day found. It goes on Wed, Oct 28." });
    expect(hintFor("Lunch 9am").text).toBe("No day found. It goes on Thu, Oct 29.");
  });

  it("asks for a title and is ready once everything is there", () => {
    expect(hintFor("tomorrow 9am").kind).toBe(HintKind.MissingTitle);
    expect(hintFor("Lunch with Ana Fri 1pm").kind).toBe(HintKind.Ready);
  });

  it("keeps unknown words in the title", () => {
    expect(parse("Blorp zazzle Fri 1pm", context).draft?.title).toBe("Blorp zazzle");
    expect(hintFor("Blorp zazzle Fri 1pm").kind).toBe(HintKind.Ready);
  });

  it("says when the text hit the length limit", () => {
    const hint = hintFor(`Lunch ${"a".repeat(quickAddLimits.text)}`.slice(0, quickAddLimits.text));
    expect(hint).toEqual({ kind: HintKind.AtLimit, text: "300 characters max." });
  });

  it("keeps the dialog hint on a failed save until the text changes", () => {
    const text = "Lunch with Ana Fri 1pm";
    const hint = hintOf({ text, result: parse(text, context), hasFailed: false, hasSaveFailed: true, settings });
    expect(hint.kind).toBe(HintKind.SaveFailed);
  });

  it("uses copy that fits touch and keyboards", () => {
    expect(hintCopy[HintKind.Ready]).not.toMatch(/return|enter|press|tap/i);
  });
});
