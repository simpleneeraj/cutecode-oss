import { describe, expect, it } from "vitest";
import { mockBaseUrl, mockSite, unreachableSite } from "./mock-site.ts";
import { createSite, fetchJson, fetchText, siteDefaults, siteUrl } from "./site.ts";

describe("site", () => {
  it("defaults to cuteui.dev", () => {
    expect(createSite({}, fetch).baseUrl).toBe(siteDefaults.baseUrl);
  });

  it("reads the base URL from the environment", () => {
    expect(createSite({ CUTEUI_URL: " http://localhost:4100 " }, fetch).baseUrl).toBe(mockBaseUrl);
  });

  it("points absolute site URLs at the configured base URL", () => {
    const { site } = mockSite({});
    expect(siteUrl(site, "https://cuteui.dev/docs/components/button.md")).toBe(
      `${mockBaseUrl}/docs/components/button.md`,
    );
  });

  it("explains an unreachable site", async () => {
    await expect(fetchText(unreachableSite(), "/llms.txt")).rejects.toThrow(
      /Could not reach http:\/\/localhost:4100.*CUTEUI_URL/,
    );
  });

  it("explains an error status", async () => {
    const { site } = mockSite({ "/llms.txt": 500 });
    await expect(fetchText(site, "/llms.txt")).rejects.toThrow(`${mockBaseUrl}/llms.txt returned 500`);
  });

  it("explains a body that is not JSON", async () => {
    const { site } = mockSite({ "/components.json": "<html>" });
    await expect(fetchJson(site, "/components.json")).rejects.toThrow("did not return valid JSON");
  });
});
