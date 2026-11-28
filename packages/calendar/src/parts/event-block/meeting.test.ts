import { describe, expect, it } from "vitest";

import { makeEvent } from "../../testing";
import { meetingLinkOf, placeOf } from "./meeting";

describe("meetingLinkOf", () => {
  it("finds a video link in the location", () => {
    const event = makeEvent({ location: "https://acme.zoom.us/j/123" });
    expect(meetingLinkOf(event)).toEqual({ url: "https://acme.zoom.us/j/123", provider: "Zoom" });
  });

  it("finds a video link in the notes", () => {
    const event = makeEvent({ notes: "Agenda first.\nJoin: https://meet.google.com/abc-defg-hij" });
    expect(meetingLinkOf(event)?.provider).toBe("Google Meet");
  });

  it("ignores links that are not video calls", () => {
    const event = makeEvent({ location: "https://example.com/zoom.us", notes: "https://notzoom.us/j/1" });
    expect(meetingLinkOf(event)).toBeNull();
  });

  it("returns nothing without a link", () => {
    expect(meetingLinkOf(makeEvent({ location: "Atlas" }))).toBeNull();
  });
});

describe("placeOf", () => {
  it("keeps a room name", () => {
    expect(placeOf(makeEvent({ location: "Atlas" }), null)).toBe("Atlas");
  });

  it("drops a location that is only the call link", () => {
    const event = makeEvent({ location: "https://acme.zoom.us/j/123" });
    expect(placeOf(event, meetingLinkOf(event))).toBeNull();
  });
});
