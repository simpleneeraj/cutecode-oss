import { describe, expect, it } from "vitest";

import { InviteeKey, InviteeRefusal, inviteeKeyOf, inviteeRefusalOf, withInvitee } from "./invitees";
import { quickEventLimits } from "./schema";

describe("invitees", () => {
  it("adds a trimmed new name once", () => {
    expect(withInvitee(["Maya"], " Leo ")).toEqual(["Maya", "Leo"]);
    expect(withInvitee(["Maya"], "Maya")).toEqual(["Maya"]);
    expect(withInvitee(["Maya"], "  ")).toEqual(["Maya"]);
  });

  it("stops at the invitee limit", () => {
    const full = Array.from({ length: quickEventLimits.invitees }, (_, index) => `Guest ${index}`);
    expect(withInvitee(full, "Leo")).toBe(full);
  });

  it("names why an entry is refused", () => {
    const full = Array.from({ length: quickEventLimits.invitees }, (_, index) => `Guest ${index}`);
    expect(inviteeRefusalOf(["Maya"], " Maya ")).toBe(InviteeRefusal.Duplicate);
    expect(inviteeRefusalOf(full, "Leo")).toBe(InviteeRefusal.Full);
    expect(inviteeRefusalOf(["Maya"], "Leo")).toBe(InviteeRefusal.None);
    expect(inviteeRefusalOf(full, "  ")).toBe(InviteeRefusal.None);
  });

  it("maps keys to what they do", () => {
    expect(inviteeKeyOf("Enter", "Leo")).toBe(InviteeKey.Add);
    expect(inviteeKeyOf(",", "Leo")).toBe(InviteeKey.Add);
    expect(inviteeKeyOf("Enter", " ")).toBe(InviteeKey.None);
    expect(inviteeKeyOf("Backspace", "")).toBe(InviteeKey.RemoveLast);
    expect(inviteeKeyOf("Backspace", "L")).toBe(InviteeKey.None);
  });
});
