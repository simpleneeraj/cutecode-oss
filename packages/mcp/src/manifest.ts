import { z } from "zod";
import { fetchJson, siteUrl, type Site } from "./site.js";

const registrySchema = z.object({
  name: z.string(),
  url: z.string(),
  installCommand: z.string(),
  dependencies: z.array(z.string()),
  registryDependencies: z.array(z.string()),
});

const componentSchema = z.object({
  name: z.string(),
  slug: z.string(),
  group: z.string().optional(),
  description: z.string(),
  docsUrl: z.string(),
  markdownUrl: z.string(),
  registry: registrySchema.nullable(),
  parts: z.array(z.object({ name: z.string(), from: z.string().optional() })),
  examples: z.array(z.object({ title: z.string(), demo: z.string().nullable() })),
});

const manifestSchema = z.object({
  notice: z.string().optional(),
  components: z.array(componentSchema),
});

export type Component = z.infer<typeof componentSchema>;
export type Example = Component["examples"][number];
export type Manifest = z.infer<typeof manifestSchema>;

export const manifestPath = "/components.json";

export async function loadManifest(site: Site) {
  const parsed = manifestSchema.safeParse(await fetchJson(site, manifestPath));
  if (!parsed.success) {
    throw new Error(`${siteUrl(site, manifestPath)} has an unexpected shape:\n${z.prettifyError(parsed.error)}`);
  }
  return parsed.data;
}

function matchesName(component: Component, name: string) {
  const wanted = name.trim().toLowerCase();
  const names = [component.name, component.slug, component.registry?.name ?? ""];
  return names.some((value) => value.toLowerCase() === wanted);
}

export function findComponent(manifest: Manifest, name: string) {
  const component = manifest.components.find((candidate) => matchesName(candidate, name));
  if (component) {
    return component;
  }
  throw new Error(`No component named "${name}". Call list_components or search_components to see the names.`);
}
