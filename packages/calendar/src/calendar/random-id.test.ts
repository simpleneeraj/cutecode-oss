import { afterEach, describe, expect, it, vi } from "vitest";

import { randomId } from "./random-id";

describe("randomId", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses randomUUID when the page has it", () => {
    expect(randomId()).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("falls back to random bytes on plain http", () => {
    const secure = globalThis.crypto;
    vi.stubGlobal("crypto", { getRandomValues: (bytes: Uint8Array<ArrayBuffer>) => secure.getRandomValues(bytes) });
    const first = randomId();
    expect(first).toMatch(/^[0-9a-f]{32}$/);
    expect(randomId()).not.toBe(first);
  });
});
