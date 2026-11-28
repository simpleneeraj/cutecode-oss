import { describe, expect, it, vi } from "vitest";

import { createEmitter } from "./emitter";

describe("createEmitter", () => {
  it("stops calling a listener after off", () => {
    const emitter = createEmitter();
    const listener = vi.fn();
    const stop = emitter.on("localeChange", listener);
    emitter.emit("localeChange", "de");
    stop();
    emitter.emit("localeChange", "fr");
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith("de");
  });

  it("keeps calling the others when one listener throws", () => {
    const emitter = createEmitter();
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const after = vi.fn();
    emitter.on("eventSelect", () => {
      throw new Error("broken");
    });
    emitter.on("eventSelect", after);
    emitter.emit("eventSelect", null);
    expect(after).toHaveBeenCalledOnce();
    expect(error).toHaveBeenCalledOnce();
    error.mockRestore();
  });
});
