import { afterEach, describe, expect, it, vi } from "vitest";

import { safeCall, safeCallAsync } from "./safe-call";

const error = vi.spyOn(console, "error").mockImplementation(() => undefined);

afterEach(() => error.mockClear());

describe("safeCall", () => {
  it("returns the value or the fallback and logs the plugin", () => {
    expect(safeCall("acme.a", "run", () => 2, 0)).toBe(2);
    expect(
      safeCall(
        "acme.a",
        "run",
        () => {
          throw new Error("broken");
        },
        0,
      ),
    ).toBe(0);
    expect(error.mock.calls[0]?.[0]).toBe("[cutecode plugin acme.a] run");
  });

  it("awaits async work", async () => {
    await expect(safeCallAsync("acme.a", "run", async () => 3, 0)).resolves.toBe(3);
    await expect(safeCallAsync("acme.a", "run", () => Promise.reject(new Error("no")), 0)).resolves.toBe(0);
  });
});
