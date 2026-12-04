# @cutecode/mcp

`@cutecode/mcp` is an MCP server that lets a coding agent find, read and install CuteUI components. Use it when you want Claude Code, Cursor or another MCP client to build with CuteUI from the real docs instead of guessing.

> **Not on npm yet**
>
> `@cutecode/mcp` is not published, and `cuteui.dev` is not live yet. The `npx` commands below show the planned shape. Until then, run the server from this repo against the local docs.

## Tools

| Tool                     | What it returns                                                                                                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `list_components`        | Every component with its slug and a short description.                                                                                                   |
| `get_component`          | A component's docs as Markdown, with its parts, dependencies, examples and install command. Pass `includeSource: true` to add the registry source files. |
| `get_example`            | The code of one example, by its title or demo id.                                                                                                        |
| `search_components`      | Components and docs pages that match a few words.                                                                                                        |
| `list_styles_and_tokens` | The theme tokens for light and dark mode, and the Tailwind utilities the style adds.                                                                     |

The server reads `/components.json`, `/llms.txt`, `/docs/<page>.md` and `/r/<name>.json` from the docs site, so its answers match the docs.

## Settings

| Variable     | Default              | What it does                                                 |
| ------------ | -------------------- | ------------------------------------------------------------ |
| `CUTEUI_URL` | `https://cuteui.dev` | The docs site to read from, such as `http://localhost:4100`. |

## Claude Code

```bash
claude mcp add cuteui -- npx -y @cutecode/mcp
```

## Cursor

Add the server to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "cuteui": {
      "command": "npx",
      "args": ["-y", "@cutecode/mcp"]
    }
  }
}
```

## Run it from this repo

Start the docs with `yarn workspace @cutecode/docs dev`, then set `CUTEUI_URL` to the address it prints. The examples use port 4100. Replace `/path/to/cutecode` with the folder of this repo.

```bash
claude mcp add cuteui-local -e CUTEUI_URL=http://localhost:4100 -- /path/to/cutecode/node_modules/.bin/tsx /path/to/cutecode/packages/mcp/src/bin.ts
```

```json
{
  "mcpServers": {
    "cuteui-local": {
      "command": "/path/to/cutecode/node_modules/.bin/tsx",
      "args": ["/path/to/cutecode/packages/mcp/src/bin.ts"],
      "env": { "CUTEUI_URL": "http://localhost:4100" }
    }
  }
}
```

## Develop

```bash
yarn workspace @cutecode/mcp test:unit
yarn workspace @cutecode/mcp typecheck
yarn workspace @cutecode/mcp lint
yarn workspace @cutecode/mcp build
```

`build` writes `dist/bin.js`, the file `npx @cutecode/mcp` runs.
