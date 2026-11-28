import { describe, expect, it } from "vitest";
import { makeEvent } from "../../../testing";
import { placeOf, videoLinkOf } from "./video-link";

describe("videoLinkOf", () => {
  it("finds a call link in the location", () => {
    const event = makeEvent({ location: "https://us02web.zoom.us/j/123?pwd=abc" });
    expect(videoLinkOf(event)).toEqual({ href: "https://us02web.zoom.us/j/123?pwd=abc", host: "us02web.zoom.us" });
  });

  it("falls back to the notes and trims www", () => {
    const event = makeEvent({ location: "Atlas", notes: "Join at https://www.meet.google.com/abc-defg-hij today" });
    expect(videoLinkOf(event)?.host).toBe("meet.google.com");
  });

  it("ignores links that are not calls", () => {
    expect(videoLinkOf(makeEvent({ location: "https://maps.example.com/atlas" }))).toBeUndefined();
    expect(videoLinkOf(makeEvent({ location: "Atlas" }))).toBeUndefined();
    expect(videoLinkOf(makeEvent({ location: "https://notzoom.us/j/1" }))).toBeUndefined();
  });
});

describe("placeOf", () => {
  it("keeps a plain place and shortens a link to its host", () => {
    expect(placeOf(makeEvent({ location: "Atlas" }))).toBe("Atlas");
    expect(placeOf(makeEvent({ location: "https://teams.microsoft.com/l/meetup" }))).toBe("teams.microsoft.com");
    expect(placeOf(makeEvent({ location: undefined }))).toBeUndefined();
  });
});
