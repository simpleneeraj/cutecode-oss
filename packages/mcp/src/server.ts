import { McpServer, type CallToolResult } from "@modelcontextprotocol/server";
import type { Site } from "./site.js";
import { getComponent, getComponentInput } from "./tools/get-component.js";
import { getExample, getExampleInput } from "./tools/get-example.js";
import { listComponents } from "./tools/list-components.js";
import { listStylesAndTokens } from "./tools/list-styles-and-tokens.js";
import { searchComponents, searchComponentsInput } from "./tools/search-components.js";

export const serverInfo = { name: "cutecode-mcp", version: "0.0.0" };

const readOnly = { readOnlyHint: true, openWorldHint: true };

function textResult(text: string): CallToolResult {
  return { content: [{ type: "text", text }] };
}

function registerCatalogTools(server: McpServer, site: Site) {
  server.registerTool(
    "list_components",
    {
      title: "List components",
      description: "List every CuteUI component with its slug and a short description.",
      annotations: readOnly,
    },
    async () => textResult(await listComponents(site)),
  );

  server.registerTool(
    "search_components",
    {
      title: "Search components",
      description: "Search CuteUI components and docs pages by name, part or description.",
      inputSchema: searchComponentsInput,
      annotations: readOnly,
    },
    async (input) => textResult(await searchComponents(site, input)),
  );

  server.registerTool(
    "list_styles_and_tokens",
    {
      title: "List styles and tokens",
      description: "List the CuteUI theme tokens for light and dark mode and the Tailwind utilities the style adds.",
      annotations: readOnly,
    },
    async () => textResult(await listStylesAndTokens(site)),
  );
}

function registerComponentTools(server: McpServer, site: Site) {
  server.registerTool(
    "get_component",
    {
      title: "Get component",
      description:
        "Get a CuteUI component's docs as Markdown, with its parts, dependencies, examples and install command.",
      inputSchema: getComponentInput,
      annotations: readOnly,
    },
    async (input) => textResult(await getComponent(site, input)),
  );

  server.registerTool(
    "get_example",
    {
      title: "Get example",
      description: "Get the source code of one example for a CuteUI component.",
      inputSchema: getExampleInput,
      annotations: readOnly,
    },
    async (input) => textResult(await getExample(site, input)),
  );
}

export function createServer(site: Site) {
  const server = new McpServer(serverInfo);
  registerCatalogTools(server, site);
  registerComponentTools(server, site);
  return server;
}
