import { createHttpHandler, localHostnames } from "@cutecode/mcp/http";
import { site } from "@/lib/site";

const isDevelopment = process.env.NODE_ENV === "development";

export const POST = createHttpHandler({
  hostnames: isDevelopment ? localHostnames : [new URL(site.url).hostname],
  fetch,
});
