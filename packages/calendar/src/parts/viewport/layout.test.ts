import { describe, expect, it } from "vitest";

import { CalendarLayout, isPhoneLayout, layoutOf, widthLayoutOf } from "./layout";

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
  it("turns a tablet width into phone landscape on a short landscape screen", () => {
    expect(layoutOf(CalendarLayout.Tablet, true)).toBe(CalendarLayout.PhoneLandscape);
    expect(layoutOf(CalendarLayout.Tablet, false)).toBe(CalendarLayout.Tablet);
  });

  it("keeps a phone width container portrait in a short landscape window", () => {
    expect(layoutOf(widthLayoutOf(400), true)).toBe(CalendarLayout.Phone);
    expect(layoutOf(widthLayoutOf(640), true)).toBe(CalendarLayout.PhoneLandscape);
  });

  it("keeps desktop and phone widths as they are", () => {
    expect(layoutOf(CalendarLayout.Desktop, true)).toBe(CalendarLayout.Desktop);
    expect(layoutOf(CalendarLayout.Phone, false)).toBe(CalendarLayout.Phone);
  });
});

describe("isPhoneLayout", () => {
  it("counts both phone layouts as phone", () => {
    expect(isPhoneLayout(CalendarLayout.Phone)).toBe(true);
    expect(isPhoneLayout(CalendarLayout.PhoneLandscape)).toBe(true);
    expect(isPhoneLayout(CalendarLayout.Tablet)).toBe(false);
  });
});
