import { describe, expect, it } from "vitest";
import { createHttpHandler, localHostnames } from "./http.ts";
import { manifest, mockBaseUrl, mockSite } from "./mock-site.ts";

const jsonRpcHeaders = {
  "content-type": "application/json",
  accept: "application/json, text/event-stream",
};

function postTo(origin: string, body: object) {
  return new Request(`${origin}/mcp`, {
    method: "POST",
    headers: { ...jsonRpcHeaders, host: new URL(origin).host },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, ...body }),
  });
}

async function readMessage(response: Response): Promise<unknown> {
  const text = await response.text();
  const dataLine = text.split("\n").find((line) => line.startsWith("data: "));
  return JSON.parse(dataLine ? dataLine.slice("data: ".length) : text);
}

describe("http handler", () => {
  it("answers a tool call with data from the requesting site", async () => {
    const { site, requested } = mockSite({ "/components.json": manifest });
    const handle = createHttpHandler({ hostnames: localHostnames, fetch: site.fetch });
    const response = await handle(
      postTo(mockBaseUrl, { method: "tools/call", params: { name: "list_components", arguments: {} } }),
    );
    expect(response.status).toBe(200);
    expect(JSON.stringify(await readMessage(response))).toContain("2 CuteUI components");
    expect(requested).toEqual([`${mockBaseUrl}/components.json`]);
  });

  it("lists the tools", async () => {
    const { site } = mockSite({});
    const handle = createHttpHandler({ hostnames: localHostnames, fetch: site.fetch });
    const message = JSON.stringify(await readMessage(await handle(postTo(mockBaseUrl, { method: "tools/list" }))));
    for (const tool of [
      "list_components",
      "search_components",
      "get_component",
      "get_example",
      "list_styles_and_tokens",
    ]) {
      expect(message).toContain(tool);
    }
  });

  it("rejects a host that is not allowed", async () => {
    const { site, requested } = mockSite({});
    const handle = createHttpHandler({ hostnames: ["cuteui.dev"], fetch: site.fetch });
    const response = await handle(postTo("http://attacker.example", { method: "tools/list" }));
    expect(response.status).toBe(403);
    expect(requested).toEqual([]);
  });
});
