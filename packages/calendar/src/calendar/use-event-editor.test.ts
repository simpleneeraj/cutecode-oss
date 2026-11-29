import { describe, expect, it } from "vitest";

import { attempt } from "./use-event-editor";

describe("attempt", () => {
  it("passes the handler result through", () => {
    expect(attempt(() => 3)).toBe(3);
  });

  it("turns a handler that throws into a rejected promise", async () => {
    const saving = attempt(() => {
      throw new Error("Offline");
    });
    expect(saving).toBeInstanceOf(Promise);
    await expect(saving).rejects.toThrow("Offline");
  });
});
