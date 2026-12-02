import type { AdvancedIndex } from "fumadocs-core/search/server";
import type { InferPageType } from "fumadocs-core/source";

import { catalog, groupLabels } from "@/components/docs-preview/catalog";
import { SearchTag, searchTagLabels } from "@/components/site-search/search-tag";

import type { source } from "./source";

type DocsPage = InferPageType<typeof source>;

export function searchTagOf(page: DocsPage) {
  const section = page.slugs.at(0);
  const tag = Object.values(SearchTag).find((value) => value === section);
  return tag ?? SearchTag.Guides;
}

function breadcrumbsOf(page: DocsPage, tag: SearchTag) {
  const entry = catalog.find((candidate) => candidate.slug === page.slugs.at(1));
  const isComponentPage = tag === SearchTag.Components && entry !== undefined;
  if (isComponentPage) {
    return [searchTagLabels[tag], groupLabels[entry.group]];
  }
  return [searchTagLabels[tag]];
}

export function buildSearchIndex(page: DocsPage): AdvancedIndex {
  const tag = searchTagOf(page);
  return {
    id: page.url,
    url: page.url,
    title: page.data.title,
    description: page.data.description,
    breadcrumbs: breadcrumbsOf(page, tag),
    tag,
    structuredData: page.data.structuredData,
  };
}
