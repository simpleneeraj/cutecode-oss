"use client";

import { useFetchSearch, useHighlightQuery } from "fumadocs-core/search/client";
import {
  SearchDialog,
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
  useSearch,
} from "fumadocs-ui/components/dialog/search";
import { BookMinimalisticIcon } from "@solar-icons/react/linear/book-minimalistic";
import { HashtagIcon } from "@solar-icons/react/linear/hashtag";
import { UndoLeftIcon } from "@solar-icons/react/linear/undo-left";
import { Fragment } from "react";
import useSWR from "swr";

import { allPages, groupLabelsOf, groupResults } from "./group-results";
import { type SearchPage, searchPagesApi } from "./search-tag";
import { siteSearchStyles } from "./style";

type ResultProps = {
  item: SearchItemType;
  onClick: () => void;
};

type GroupedResultProps = ResultProps & {
  groupLabels: Map<string, string>;
};

type EmptyResultsProps = {
  query: string;
};

const styles = siteSearchStyles();

const noPages: SearchPage[] = [];

function isSearchPage(value: unknown): value is SearchPage {
  const isObject = typeof value === "object" && value !== null;
  return isObject && "url" in value && "title" in value && "tag" in value;
}

async function fetchSearchPages(url: string) {
  const response = await fetch(url);
  const body: unknown = await response.json();
  return Array.isArray(body) ? body.filter(isSearchPage) : noPages;
}

function GroupedResult({ item, onClick, groupLabels }: GroupedResultProps) {
  const { query } = useSearch();
  const highlightRef = useHighlightQuery(query);
  const isPage = item.type === "page";
  const ResultIcon = isPage ? BookMinimalisticIcon : HashtagIcon;
  const label = groupLabels.get(item.id);
  const text = item.type === "action" ? null : item.content;

  return (
    <Fragment>
      {label === undefined ? null : <p className={styles.groupLabel()}>{label}</p>}
      <SearchDialogListItem className={styles.row({ isPage })} item={item} onClick={onClick}>
        <ResultIcon aria-hidden="true" className={styles.rowIcon()} />
        <span className={styles.rowText()} ref={highlightRef}>
          {text}
        </span>
      </SearchDialogListItem>
    </Fragment>
  );
}

function EmptyResults({ query }: EmptyResultsProps) {
  return (
    <div className={styles.empty()} role="status">
      <p className={styles.emptyTitle()}>{`No results for “${query}”`}</p>
      <p>Try a component name, such as Button or Dialog.</p>
    </div>
  );
}

export function SiteSearchDialog({ open, onOpenChange }: SharedProps) {
  const search = useFetchSearch({});
  const { data: pages = noPages } = useSWR(open ? searchPagesApi : null, fetchSearchPages);
  const results = search.data ? groupResults(search.data.items, pages) : null;
  const shown = results ?? allPages(pages);
  const groupLabels = groupLabelsOf(shown, pages);

  return (
    <SearchDialog {...search} onOpenChange={onOpenChange} open={open}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput placeholder="Search documentation…" />
        </SearchDialogHeader>
        <SearchDialogList
          className={styles.list()}
          defaultItems={shown}
          Empty={() => <EmptyResults query={search.search} />}
          Item={(props) => <GroupedResult {...props} groupLabels={groupLabels} />}
          items={results ?? undefined}
        />
        <SearchDialogFooter className={styles.footer()}>
          Go to page
          <kbd className={styles.key()}>
            <UndoLeftIcon aria-label="Enter" className={styles.keyIcon()} />
          </kbd>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}
