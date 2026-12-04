import { z } from "zod";
import { findComponent, loadManifest, type Component } from "../manifest.js";
import { fetchJson, fetchText, siteUrl, type Site } from "../site.js";

export const getComponentInput = z.object({
  name: z.string().min(1).describe("Component name, slug or registry name, such as button or @cutecode/button."),
  includeSource: z.boolean().default(false).describe("Also return the source files from the registry item."),
});

const registryItemSchema = z.object({
  files: z.array(z.object({ path: z.string(), content: z.string() })),
});

type RegistryFile = z.output<typeof registryItemSchema>["files"][number];

function listOf(items: string[]) {
  return items.length > 0 ? items.join(", ") : "none";
}

function fencedFile(file: RegistryFile) {
  const language = file.path.split(".").pop() ?? "";
  return `## ${file.path}\n\n\`\`\`${language}\n${file.content}\n\`\`\``;
}

function registryLines(component: Component) {
  const { registry } = component;
  if (!registry) {
    return ["- Install: not in the registry. Follow the install steps in the docs below."];
  }
  return [
    `- Install: \`${registry.installCommand}\``,
    `- Registry name: ${registry.name}`,
    `- Dependencies: ${listOf(registry.dependencies)}`,
    `- Registry dependencies: ${listOf(registry.registryDependencies)}`,
  ];
}

function summaryOf(component: Component, notice: string | undefined) {
  return [
    `# ${component.name}`,
    component.description,
    notice ?? "",
    "",
    `- Docs: ${component.docsUrl}`,
    ...registryLines(component),
    `- Parts: ${listOf(component.parts.map((part) => part.name))}`,
    `- Examples: ${listOf(component.examples.map((example) => example.title))}`,
  ].join("\n");
}

async function sourceOf(site: Site, component: Component) {
  if (!component.registry) {
    throw new Error(`${component.name} has no registry item, so there is no source to return.`);
  }
  const { url } = component.registry;
  const parsed = registryItemSchema.safeParse(await fetchJson(site, url));
  if (!parsed.success) {
    throw new Error(`${siteUrl(site, url)} has no source files.`);
  }
  return parsed.data.files.map(fencedFile).join("\n\n");
}

export async function getComponent(site: Site, input: z.output<typeof getComponentInput>) {
  const manifest = await loadManifest(site);
  const component = findComponent(manifest, input.name);
  const markdown = await fetchText(site, component.markdownUrl);
  const sections = [summaryOf(component, manifest.notice), "---", markdown];
  if (input.includeSource) {
    sections.push("---", "# Source", await sourceOf(site, component));
  }
  return sections.join("\n\n");
}
