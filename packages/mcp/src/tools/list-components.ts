import { loadManifest } from "../manifest.ts";
import type { Site } from "../site.ts";

export async function listComponents(site: Site) {
  const { components, notice } = await loadManifest(site);
  const lines = components.map((component) => `- ${component.name} (${component.slug}): ${component.description}`);
  return [
    `${components.length} CuteUI components. Call get_component with a slug for docs and install steps.`,
    notice ?? "",
    "",
    ...lines,
  ].join("\n");
}
