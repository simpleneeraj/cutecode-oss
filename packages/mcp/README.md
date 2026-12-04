# @cutecode/mcp

`@cutecode/mcp` is an MCP server that lets a coding agent find, read and install CuteUI components. Use it when you want Claude Code, Cursor or another MCP client to build with CuteUI from the real docs instead of guessing.

The server answers in 2 ways:

- Over HTTP at `https://cuteui.dev/mcp`, hosted by the docs site. Nothing to install.
- Over stdio, as the `cutecode-mcp` command from the `@cutecode/mcp` package.

> **Not live yet**
>
> `cuteui.dev` is not live and `@cutecode/mcp` is not on npm yet. The `https://cuteui.dev/mcp` and `npx` commands below show the planned shape. Until then, use the local docs, as in [Run it from this repo](#run-it-from-this-repo).

## Tools

| Tool                     | What it returns                                                                                                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `list_components`        | Every component with its slug and a short description.                                                                                                   |
| `get_component`          | A component's docs as Markdown, with its parts, dependencies, examples and install command. Pass `includeSource: true` to add the registry source files. |
| `get_example`            | The code of one example, by its title or demo id.                                                                                                        |
| `search_components`      | Components and docs pages that match a few words.                                                                                                        |
| `list_styles_and_tokens` | The theme tokens for light and dark mode, and the Tailwind utilities the style adds.                                                                     |

The server reads `/components.json`, `/llms.txt`, `/docs/<page>.md` and `/r/<name>.json` from the docs site, so its answers match the docs. Over HTTP it reads from the site that serves `/mcp`.

## Settings

These apply to the stdio command. The HTTP server needs none.

| Variable     | Default              | What it does                                                 |
| ------------ | -------------------- | ------------------------------------------------------------ |
| `CUTEUI_URL` | `https://cuteui.dev` | The docs site to read from, such as `http://localhost:4100`. |

## Claude Code

Over HTTP:

```bash
claude mcp add --transport http cuteui https://cuteui.dev/mcp
```

Over stdio:

```bash
claude mcp add cuteui -- npx -y @cutecode/mcp
```

## Cursor

Add the server to `.cursor/mcp.json`. Over HTTP:

```json
{
  "mcpServers": {
    "cuteui": {
      "url": "https://cuteui.dev/mcp"
    }
  }
}
```

Over stdio:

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

Start the docs with `yarn workspace @cutecode/docs dev`. The examples use port 4100, so change it to the port the dev server prints. In development, `/mcp` accepts requests sent to `localhost` only. In production, it accepts requests sent to `cuteui.dev` only.

Over HTTP, point the client at the local docs:

```bash
claude mcp add --transport http cuteui-local http://localhost:4100/mcp
```

Over stdio, set `CUTEUI_URL` to the local docs. Replace `/path/to/cutecode` with the folder of this repo.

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

`build` writes `dist/bin.js`, the file `npx @cutecode/mcp` runs. The docs site imports the HTTP handler from `@cutecode/mcp/http`, which points at the TypeScript source in `src/http.ts`.
