import { describe, expect, it } from "vitest";

import { EventFieldKind, switchValues } from "../../types";
import { readQuickEvent } from "./form-data";

const fields = [
  { name: "room", label: "Room", kind: EventFieldKind.Text },
  { name: "private", label: "Private", kind: EventFieldKind.Switch },
  { name: "video", label: "Video", kind: EventFieldKind.Switch },
];

describe("readQuickEvent", () => {
  it("reads every posted field", () => {
    const formData = new FormData();
    formData.append("title", "Lunch");
    formData.append("calendarId", "work");
    formData.append("place", "Atlas");
    formData.append("invitees", "Ana");
    formData.append("invitees", "Sam");
    formData.append("meta.room", "4B");
    formData.append("meta.private", switchValues.on);
    formData.append("meta.video", switchValues.off);
    expect(readQuickEvent(formData, fields)).toEqual({
      title: "Lunch",
      calendarId: "work",
      place: "Atlas",
      invitees: ["Ana", "Sam"],
      meta: { room: "4B", private: switchValues.on, video: switchValues.off },
    });
  });

  it("leaves out unposted extra fields and blanks missing text", () => {
    const formData = new FormData();
    formData.append("meta.room", "");
    expect(readQuickEvent(formData, fields)).toEqual({
      title: "",
      calendarId: "",
      place: "",
      invitees: [],
      meta: { room: "" },
    });
  });
});
