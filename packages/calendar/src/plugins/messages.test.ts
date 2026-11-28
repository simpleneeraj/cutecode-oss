import { describe, expect, it } from "vitest";

import { messageOf } from "./messages";

const messages = { en: { greet: "Hi {name}", only: "English only" }, de: { greet: "Hallo {name}" }, "de-CH": { greet: "Grüezi {name}" } };

describe("messageOf", () => {
  it("prefers the exact locale, then the language, then English, then the key", () => {
    expect(messageOf(messages, "de-CH", "greet", { name: "Ana" })).toBe("Grüezi Ana");
    expect(messageOf(messages, "de-AT", "greet", { name: "Ana" })).toBe("Hallo Ana");
    expect(messageOf(messages, "fr", "only")).toBe("English only");
    expect(messageOf(messages, "fr", "missing")).toBe("missing");
    expect(messageOf(undefined, "en", "missing")).toBe("missing");
  });

  it("leaves unknown placeholders in place", () => {
    expect(messageOf(messages, "en", "greet")).toBe("Hi {name}");
    expect(messageOf(messages, "en", "greet", { other: 1 })).toBe("Hi {name}");
  });
});
