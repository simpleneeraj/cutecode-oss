#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer } from "./server.ts";
import { createSite } from "./site.ts";

serveStdio(() => createServer(createSite(process.env, fetch)), {
  onerror: (error) => console.error(error.message),
});
