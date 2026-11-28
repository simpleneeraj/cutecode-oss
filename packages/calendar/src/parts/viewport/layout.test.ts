import { describe, expect, it } from "vitest";

import { CalendarLayout, layoutOf, widthLayoutOf } from "./layout";

describe("widthLayoutOf", () => {
  it("switches from phone to tablet at 640", () => {
    expect(widthLayoutOf(639)).toBe(CalendarLayout.Phone);
    expect(widthLayoutOf(640)).toBe(CalendarLayout.Tablet);
  });

  it("switches from tablet to desktop at 1024", () => {
    expect(widthLayoutOf(1023)).toBe(CalendarLayout.Tablet);
    expect(widthLayoutOf(1024)).toBe(CalendarLayout.Desktop);
  });
});

describe("layoutOf", () => {
  it("turns a tablet width into phone on a short landscape screen", () => {
    expect(layoutOf(CalendarLayout.Tablet, true)).toBe(CalendarLayout.Phone);
    expect(layoutOf(CalendarLayout.Tablet, false)).toBe(CalendarLayout.Tablet);
  });

  it("keeps desktop and phone widths as they are", () => {
    expect(layoutOf(CalendarLayout.Desktop, true)).toBe(CalendarLayout.Desktop);
    expect(layoutOf(CalendarLayout.Phone, false)).toBe(CalendarLayout.Phone);
  });
});
