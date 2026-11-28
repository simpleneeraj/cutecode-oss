import type { PluginCheckInput } from "./dev-checks";

declare const process: { env: { NODE_ENV?: string } };

export function reportDevIssues(input: PluginCheckInput) {
  if (process.env.NODE_ENV !== "production") {
    void import("./dev-checks").then(({ checkPlugins }) => {
      for (const found of checkPlugins(input)) {
        console.warn(`[cutecode plugin ${found.pluginId}] ${found.kind}: ${found.detail}`);
      }
    });
  }
}
