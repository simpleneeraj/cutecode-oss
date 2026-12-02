"use client";

import { useFetchSearch, useHighlightQuery } from "fumadocs-core/search/client";
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
  type SearchItemType,
  type SharedProps,
  TagsList,
  TagsListItem,
  useSearch,
} from "fumadocs-ui/components/dialog/search";
import { useState } from "react";
import useSWR from "swr";

import { descriptionOf, groupResults } from "./group-results";
import { type SearchPage, searchPagesApi, SearchTag, searchTagLabels } from "./search-tag";
import { siteSearchStyles } from "./style";

type ResultProps = {
  item: SearchItemType;
  onClick: () => void;
};

type PageResultProps = ResultProps & {
  pages: SearchPage[];
};

type EmptyResultsProps = {
  query: string;
};

const styles = siteSearchStyles();

const noPages: SearchPage[] = [];

function isSearchPage(value: unknown): value is SearchPage {
  const isObject = typeof value === "object" && value !== null;
  return isObject && "url" in value && "title" in value && "description" in value;
}

async function fetchSearchPages(url: string) {
  const response = await fetch(url);
  const body: unknown = await response.json();
  return Array.isArray(body) ? body.filter(isSearchPage) : noPages;
}

function PageResult({ item, onClick, pages }: PageResultProps) {
  const { query } = useSearch();
  const highlightRef = useHighlightQuery(query);
  const isPage = item.type === "page";
  if (!isPage) {
    return <SearchDialogListItem className={styles.section()} item={item} onClick={onClick} />;
  }

  return (
    <SearchDialogListItem className={styles.page()} item={item} onClick={onClick}>
      <span className={styles.crumbs()}>{item.breadcrumbs?.join(" › ")}</span>
      <span className={styles.pageText()} ref={highlightRef}>
        <span className={styles.title()}>{item.content}</span>
        <span className={styles.description()}>{descriptionOf(pages, item.url)}</span>
      </span>
    </SearchDialogListItem>
  );
}

function EmptyResults({ query }: EmptyResultsProps) {
  return (
    <div className={styles.empty()} role="status">
      <p className={styles.emptyTitle()}>{`No results for “${query}”`}</p>
      <p>Try a component name, such as Button or Dialog, or clear the filter.</p>
    </div>
  );
}

export function SiteSearchDialog({ open, onOpenChange }: SharedProps) {
  const [tag, setTag] = useState<string | undefined>(undefined);
  const search = useFetchSearch({ tag });
  const { data: pages = noPages } = useSWR(open ? searchPagesApi : null, fetchSearchPages);
  const items = search.data ? groupResults(search.data.items, pages) : null;

  return (
    <SearchDialog {...search} onOpenChange={onOpenChange} open={open}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput placeholder="Search components and guides…" />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList
          Empty={() => <EmptyResults query={search.search} />}
          Item={(props) => <PageResult {...props} pages={pages} />}
          items={items}
        />
      </SearchDialogContent>
      <SearchDialogFooter>
        <TagsList allowClear onTagChange={setTag} tag={tag}>
          {Object.values(SearchTag).map((value) => (
            <TagsListItem key={value} value={value}>
              {searchTagLabels[value]}
            </TagsListItem>
          ))}
        </TagsList>
      </SearchDialogFooter>
    </SearchDialog>
  );
}
