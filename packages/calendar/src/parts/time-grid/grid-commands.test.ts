import { describe, expect, it } from "vitest";

import { KeyCommand } from "../../types";
import { createHandlerOf } from "./grid-commands";
import type { CalendarActions } from "./props";

const onEventOpen = () => undefined;
const onSlotCreate = () => undefined;
const onQuickAdd = () => undefined;

describe("createHandlerOf", () => {
  it("creates on N with the slot handler", () => {
    const actions: CalendarActions = { onEventOpen, onSlotCreate, onQuickAdd };
    expect(createHandlerOf(KeyCommand.NewEvent, actions)).toBe(onSlotCreate);
  });

  it("opens quick add on Mod+K when a quick add handler exists", () => {
    const actions: CalendarActions = { onEventOpen, onSlotCreate, onQuickAdd };
    expect(createHandlerOf(KeyCommand.QuickAdd, actions)).toBe(onQuickAdd);
  });

  it("does nothing on Mod+K without quick add, even when N can create", () => {
    const actions: CalendarActions = { onEventOpen, onSlotCreate };
    expect(createHandlerOf(KeyCommand.QuickAdd, actions)).toBeUndefined();
  });
});
