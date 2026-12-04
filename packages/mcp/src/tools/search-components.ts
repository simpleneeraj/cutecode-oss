import { z } from "zod";
import { loadManifest, type Component } from "../manifest.ts";
import { fetchText, siteDefaults, type Site } from "../site.ts";

export const searchComponentsInput = z.object({
  query: z.string().trim().min(1).describe("Words to match, such as date picker or confirm dialog."),
  limit: z.number().int().min(1).max(50).default(10).describe("Most results to return."),
});

type DocsPage = { title: string; url: string; description: string };

const llmsPath = "/llms.txt";
const llmsLinePattern = /^- \[(.+?)\]\((.+?)\)(?::\s*(.*))?$/;
const weights = { name: 3, part: 2, description: 1 };

function wordsOf(query: string) {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function countMatches(words: string[], text: string, weight: number) {
  const haystack = text.toLowerCase();
  return words.filter((word) => haystack.includes(word)).length * weight;
}

function componentScore(component: Component, words: string[]) {
  const parts = component.parts.map((part) => part.name).join(" ");
  return (
    countMatches(words, `${component.name} ${component.slug}`, weights.name) +
    countMatches(words, parts, weights.part) +
    countMatches(words, `${component.group ?? ""} ${component.description}`, weights.description)
  );
}

export function parseLlmsPages(text: string) {
  return text.split("\n").flatMap((line): DocsPage[] => {
    const match = llmsLinePattern.exec(line.trim());
    if (!match?.[1] || !match[2]) {
      return [];
    }
    return [{ title: match[1], url: match[2], description: match[3] ?? "" }];
  });
}

function pathOf(url: string) {
  return new URL(url, siteDefaults.baseUrl).pathname;
}

function rankComponents(components: Component[], words: string[], limit: number) {
  return components
    .map((component) => ({ component, score: componentScore(component, words) }))
    .filter((result) => result.score > 0)
    .sort((first, second) => second.score - first.score)
    .slice(0, limit)
    .map(({ component }) => `- ${component.name} (${component.slug}): ${component.description}`);
}

function rankPages(pages: DocsPage[], components: Component[], words: string[], limit: number) {
  const componentUrls = new Set(components.map((component) => pathOf(component.docsUrl)));
  return pages
    .filter((page) => !componentUrls.has(pathOf(page.url)))
    .map((page) => ({ page, score: countMatches(words, `${page.title} ${page.description}`, weights.description) }))
    .filter((result) => result.score > 0)
    .sort((first, second) => second.score - first.score)
    .slice(0, limit)
    .map(({ page }) => `- ${page.title}: ${page.url}`);
}

export async function searchComponents(site: Site, input: z.output<typeof searchComponentsInput>) {
  const words = wordsOf(input.query);
  const [{ components }, llms] = await Promise.all([loadManifest(site), fetchText(site, llmsPath)]);
  const componentLines = rankComponents(components, words, input.limit);
  const pageLines = rankPages(parseLlmsPages(llms), components, words, input.limit);
  if (componentLines.length === 0 && pageLines.length === 0) {
    return `Nothing matches "${input.query}". Try fewer or broader words, or call list_components.`;
  }
  return [
    "## Components",
    componentLines.join("\n") || "No component matches.",
    "",
    "## Docs pages",
    pageLines.join("\n") || "No docs page matches.",
  ].join("\n");
}
