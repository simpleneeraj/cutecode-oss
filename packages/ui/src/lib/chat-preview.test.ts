import { describe, expect, it } from "vitest";

import { splitChatMessagePreview } from "./chat-preview";

describe("splitChatMessagePreview", () => {
  it("keeps short messages whole", () => {
    expect(splitChatMessagePreview("Lunch at noon?", 40)).toEqual({ preview: "Lunch at noon?", remainder: null });
  });

  it("splits long messages at a space", () => {
    const { preview, remainder } = splitChatMessagePreview("The release notes are ready for review", 20);
    expect(preview).toBe("The release notes");
    expect(remainder).toBe("are ready for review");
  });
});
