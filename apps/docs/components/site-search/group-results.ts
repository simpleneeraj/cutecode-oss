import type { SearchResultItem, SearchResultRecord } from "fumadocs-core/search/client";

import { type SearchPage, SearchTag, searchTagLabels, searchTagOrder } from "./search-tag";

type PageGroup = {
  url: string;
  page: SearchResultRecord | undefined;
  sections: SearchResultRecord[];
};

const sectionsPerPage = 2;

function pageUrlOf(url: string) {
  return url.split("#").at(0) ?? url;
}

function findPage(pages: SearchPage[], url: string) {
  return pages.find((page) => page.url === url);
}

function tagOf(pages: SearchPage[], url: string) {
  return findPage(pages, pageUrlOf(url))?.tag ?? SearchTag.Guides;
}

function rankOf(pages: SearchPage[], url: string) {
  return searchTagOrder.indexOf(tagOf(pages, url));
}

function pageRecord(url: string, title: string): SearchResultRecord {
  return { id: `${url}#page`, url, type: "page", content: title, hastContent: { type: "root", children: [] } };
}

function pageRecordOf(group: PageGroup, pages: SearchPage[]): SearchResultRecord {
  if (group.page) {
    return group.page;
  }
  return pageRecord(group.url, findPage(pages, group.url)?.title ?? group.url);
}

function groupByPage(items: SearchResultItem[]) {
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
    const isHeading = item.type === "heading";
    const hasRoom = group.sections.length < sectionsPerPage;
    if (isHeading && hasRoom) {
      group.sections.push(item);
    }
  }
  return [...groups.values()];
}

export function groupResults(items: SearchResultItem[], pages: SearchPage[]): SearchResultRecord[] {
  return groupByPage(items)
    .toSorted((first, second) => rankOf(pages, first.url) - rankOf(pages, second.url))
    .flatMap((group) => [pageRecordOf(group, pages), ...group.sections]);
}

export function allPages(pages: SearchPage[]): SearchResultRecord[] {
  return pages
    .toSorted((first, second) => first.title.localeCompare(second.title))
    .toSorted((first, second) => rankOf(pages, first.url) - rankOf(pages, second.url))
    .map((page) => pageRecord(page.url, page.title));
}

export function groupLabelsOf(records: SearchResultRecord[], pages: SearchPage[]) {
  const labels = new Map<string, string>();
  let previous: SearchTag | null = null;
  for (const record of records) {
    const tag = tagOf(pages, record.url);
    if (tag !== previous) {
      labels.set(record.id, searchTagLabels[tag]);
    }
    previous = tag;
  }
  return labels;
}
