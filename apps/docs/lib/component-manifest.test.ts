import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { catalog, ComponentGroup } from "@/components/docs-preview/catalog";

import { createComponentManifest, type ManifestPage } from "./component-manifest";
import { site } from "./site";

const docsRoot = path.join(import.meta.dirname, "..");
const contentRoot = path.join(docsRoot, "content/docs");
const registryRoot = path.join(docsRoot, "public/r");

function isRouteGroup(segment: string) {
  return segment.startsWith("(") && segment.endsWith(")");
}

function urlOf(file: string) {
  const segments = path
    .relative(contentRoot, file)
    .replace(/\.mdx$/, "")
    .split(path.sep)
    .filter((segment) => !isRouteGroup(segment) && segment !== "index");
  return ["/docs", ...segments].join("/");
}

function readPage(file: string): ManifestPage {
  const raw = readFileSync(file, "utf8");
  const description = raw.match(/^description:\s*(.+)$/m)?.[1];
  return { url: urlOf(file), description, raw };
}

function readPages() {
  return readdirSync(contentRoot, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => readPage(path.join(contentRoot, file)));
}

function pathOf(url: string) {
  return url.replace(site.url, "");
}

const pages = readPages();
const manifest = createComponentManifest(pages);
const calendarSlugs = catalog.filter((entry) => entry.group === ComponentGroup.Calendar).map((entry) => entry.slug);
const libraryEntries = manifest.components.filter((entry) => !calendarSlugs.includes(entry.slug));
const exampleHeading = /^## Examples$/m;
const entriesWithExamples = manifest.components.filter((entry) =>
  exampleHeading.test(pages.find((page) => page.url === pathOf(entry.docsUrl))?.raw ?? ""),
);

describe("component manifest", () => {
  it("has one entry per catalog entry", () => {
    const slugs = manifest.components.map((entry) => entry.slug);
    expect(slugs).toEqual(catalog.map((entry) => entry.slug));
  });

  it.each(manifest.components)("$slug points at a docs page", (entry) => {
    const pageUrls = pages.map((page) => page.url);
    expect(pageUrls).toContain(pathOf(entry.docsUrl));
  });

  it.each(libraryEntries)("$slug points at a registry item that exists", (entry) => {
    const registryName = entry.registry?.name.replace("@cutecode/", "") ?? "";
    expect(entry.registry).not.toBeNull();
    expect(existsSync(path.join(registryRoot, `${registryName}.json`))).toBe(true);
  });

  it.each(manifest.components)("$slug lists its parts", (entry) => {
    expect(entry.parts.length).toBeGreaterThan(0);
  });

  it.each(entriesWithExamples)("$slug lists the examples its page shows", (entry) => {
    expect(entry.examples.length).toBeGreaterThan(0);
  });

  it.each(manifest.components)("$slug has a description", (entry) => {
    expect(entry.description.length).toBeGreaterThan(0);
  });

  it("uses one install command shape", () => {
    const button = manifest.components.find((entry) => entry.slug === "button");
    expect(button?.registry?.installCommand).toBe("npx shadcn@latest add @cutecode/button");
  });
});
