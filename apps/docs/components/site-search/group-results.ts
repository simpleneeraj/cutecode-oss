import type { SearchResultItem, SearchResultRecord } from "fumadocs-core/search/client";

import type { SearchPage } from "./search-tag";

type PageGroup = {
  url: string;
  page: SearchResultRecord | undefined;
  sections: SearchResultRecord[];
};

const sectionsPerPage = 3;

function pageUrlOf(url: string) {
  return url.split("#").at(0) ?? url;
}

function findPage(pages: SearchPage[], url: string) {
  return pages.find((page) => page.url === url);
}

function isPageDescription(record: SearchResultRecord, pages: SearchPage[]) {
  return record.content === findPage(pages, pageUrlOf(record.url))?.description;
}

function pageRecordOf(group: PageGroup, pages: SearchPage[]): SearchResultRecord {
  if (group.page) {
    return group.page;
  }
  const title = findPage(pages, group.url)?.title ?? group.url;
  return { id: `${group.url}#page`, url: group.url, type: "page", content: title, hastContent: { type: "root", children: [] } };
}

function groupByPage(items: SearchResultItem[], pages: SearchPage[]) {
  const groups = new Map<string, PageGroup>();
  for (const item of items) {
    const isTable = item.type === "table";
    if (isTable) {
      continue;
    }
    const url = pageUrlOf(item.url);
    const group = groups.get(url) ?? { url, page: undefined, sections: [] };
    groups.set(url, group);
    const isPage = item.type === "page";
    if (isPage) {
      group.page = item;
      continue;
    }
    const hasRoom = group.sections.length < sectionsPerPage;
    if (hasRoom && !isPageDescription(item, pages)) {
      group.sections.push(item);
    }
  }
  return [...groups.values()];
}

export function groupResults(items: SearchResultItem[], pages: SearchPage[]): SearchResultRecord[] {
  return groupByPage(items, pages).flatMap((group) => [pageRecordOf(group, pages), ...group.sections]);
}

export function descriptionOf(pages: SearchPage[], url: string) {
  return findPage(pages, pageUrlOf(url))?.description ?? "";
}
