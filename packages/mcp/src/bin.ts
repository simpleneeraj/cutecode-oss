#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer } from "./server.js";
import { createSite } from "./site.js";

serveStdio(() => createServer(createSite(process.env, fetch)), {
  onerror: (error) => console.error(error.message),
});
