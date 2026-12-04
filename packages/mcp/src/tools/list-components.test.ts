import { describe, expect, it } from "vitest";
import { manifest, mockSite, unreachableSite } from "../mock-site.ts";
import { listComponents } from "./list-components.ts";

describe("list_components", () => {
  it("lists every component with its slug and the notice", async () => {
    const { site, requested } = mockSite({ "/components.json": manifest });
    const text = await listComponents(site);
    expect(text).toContain("2 CuteUI components");
    expect(text).toContain(manifest.notice);
    expect(text).toContain("- Button (button): A button with tones, sizes and a loading state.");
    expect(text).toContain("- Dialog (dialog)");
    expect(requested).toEqual(["http://localhost:4100/components.json"]);
  });

  it("explains an unreachable site", async () => {
    await expect(listComponents(unreachableSite())).rejects.toThrow("Could not reach");
  });
});
