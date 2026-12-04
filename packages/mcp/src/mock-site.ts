import type { Component } from "./manifest.ts";
import { createSite } from "./site.ts";

export const mockBaseUrl = "http://localhost:4100";

type Route = string | object | number;

export const buttonComponent: Component = {
  name: "Button",
  slug: "button",
  group: "controls",
  description: "A button with tones, sizes and a loading state.",
  docsUrl: "https://cuteui.dev/docs/components/button",
  markdownUrl: "https://cuteui.dev/docs/components/button.md",
  registry: {
    name: "@cutecode/button",
    url: "https://cuteui.dev/r/button.json",
    installCommand: "npx shadcn@latest add @cutecode/button",
    dependencies: ["@base-ui/react"],
    registryDependencies: ["@cutecode/utils"],
  },
  parts: [{ name: "Button", from: "@cutecode/ui/components/button" }],
  examples: [
    { title: "Loading", demo: "button/loading" },
    { title: "Icon toolbar", demo: "button/toolbar" },
  ],
};

export const dialogComponent: Component = {
  name: "Dialog",
  slug: "dialog",
  group: "overlays",
  description: "A modal window that asks for a choice.",
  docsUrl: "https://cuteui.dev/docs/components/dialog",
  markdownUrl: "https://cuteui.dev/docs/components/dialog.md",
  registry: null,
  parts: [{ name: "DialogTrigger" }, { name: "DialogPopup" }],
  examples: [],
};

export const manifest = {
  name: "CuteUI",
  notice: "The registry and the npm packages are not published yet.",
  components: [buttonComponent, dialogComponent],
};

function responseFor(route: Route) {
  if (typeof route === "number") {
    return new Response("missing", { status: route });
  }
  if (typeof route === "string") {
    return new Response(route);
  }
  return Response.json(route);
}

export function mockSite(routes: Record<string, Route>) {
  const requested: string[] = [];
  const site = createSite({ CUTEUI_URL: mockBaseUrl }, async (url) => {
    requested.push(url);
    const route = routes[new URL(url).pathname];
    return responseFor(route ?? 404);
  });
  return { site, requested };
}

export function unreachableSite() {
  return createSite({ CUTEUI_URL: mockBaseUrl }, async () => {
    throw new TypeError("fetch failed");
  });
}
