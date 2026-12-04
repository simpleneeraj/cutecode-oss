import {
  createMcpHandler,
  hostHeaderValidationResponse,
  localhostAllowedHostnames,
} from "@modelcontextprotocol/server";
import { createServer } from "./server.ts";
import { siteDefaults, type Fetcher } from "./site.ts";

export type HttpHandlerOptions = {
  hostnames: string[];
  fetch: Fetcher;
};

export const localHostnames = localhostAllowedHostnames();

function originOf(request: Request | undefined) {
  if (!request) {
    return siteDefaults.baseUrl;
  }
  return new URL(request.url).origin;
}

export function createHttpHandler({ hostnames, fetch }: HttpHandlerOptions) {
  const handler = createMcpHandler(({ requestInfo }) => createServer({ baseUrl: originOf(requestInfo), fetch }));
  return async (request: Request) => hostHeaderValidationResponse(request, hostnames) ?? handler.fetch(request);
}
