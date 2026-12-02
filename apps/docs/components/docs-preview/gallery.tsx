"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@cutecode/ui/components/empty";
import { Input } from "@cutecode/ui/components/input";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { motion as motionTokens } from "@cutecode/ui/tokens/motion";
import { CloseCircleIcon } from "@solar-icons/react/linear/close-circle";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { type KeyboardEvent, Suspense, useState } from "react";

import { type CatalogEntry, catalog, ComponentGroup, groupLabels, hrefOf } from "./catalog";
import { GalleryCard } from "./gallery-card";
import { galleryStyles } from "./style";

enum GroupFilter {
  All = "all",
}

type Filter = GroupFilter | ComponentGroup;

type GalleryProps = {
  readyHrefs: string[];
};

type GalleryBodyProps = {
  readyHrefs: string[];
  initialFilter: Filter;
};

type GallerySearchProps = {
  query: string;
  onQueryChange: (query: string) => void;
};

type GroupSelectProps = {
  value: Filter;
  onValueChange: (value: Filter) => void;
};

type GalleryEmptyProps = {
  isShown: boolean;
  query: string;
  onClear: () => void;
};

type FilterChoice = {
  value: Filter;
  label: string;
};

const filterChoices: FilterChoice[] = [
  { value: GroupFilter.All, label: "All groups" },
  ...Object.values(ComponentGroup).map((group) => ({ value: group, label: groupLabels[group] })),
];

const fadeIn = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };

const instantTransition = { duration: 0 };

const styles = galleryStyles();

function useFadeTransition() {
  const isReducedMotion = useReducedMotion();
  return isReducedMotion ? instantTransition : motionTokens.fade;
}

const alphabeticalCatalog = catalog.toSorted((first, second) =>
  first.name.localeCompare(second.name, "en", { sensitivity: "base" }),
);

function searchTextOf(entry: CatalogEntry) {
  return `${entry.name} ${entry.description} ${groupLabels[entry.group]}`.toLowerCase();
}

function filterCatalog(query: string, filter: Filter) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const isAllGroups = filter === GroupFilter.All;
  return alphabeticalCatalog.filter((entry) => {
    const isInGroup = isAllGroups || entry.group === filter;
    const text = searchTextOf(entry);
    return isInGroup && words.every((word) => text.includes(word));
  });
}

function countLabelOf(count: number) {
  const isOne = count === 1;
  if (isOne) {
    return "1 component";
  }
  return `${count} components`;
}

function GallerySearch({ query, onQueryChange }: GallerySearchProps) {
  const transition = useFadeTransition();
  const hasQuery = query.length > 0;

  function clearOnEscape(event: KeyboardEvent<HTMLInputElement>) {
    const isEscape = event.key === "Escape" && hasQuery;
    if (isEscape) {
      event.preventDefault();
      onQueryChange("");
    }
  }

  return (
    <div className={styles.search()}>
      <MagnifierIcon aria-hidden="true" className={styles.searchIcon()} />
      <Input
        aria-label="Search components"
        className={styles.searchInput()}
        onKeyDown={clearOnEscape}
        onValueChange={onQueryChange}
        placeholder="Search components…"
        type="search"
        value={query}
      />
      <AnimatePresence initial={false}>
        {hasQuery ? (
          <motion.div {...fadeIn} className={styles.clear()} key="clear" transition={transition}>
            <Button aria-label="Clear search" onClick={() => onQueryChange("")} size="icon-sm" variant="ghost">
              <CloseCircleIcon aria-hidden="true" />
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function GroupSelect({ value, onValueChange }: GroupSelectProps) {
  function choose(next: Filter | null) {
    const isCleared = next === null;
    if (isCleared) {
      return;
    }
    onValueChange(next);
  }

  return (
    <Select<Filter> items={filterChoices} onValueChange={choose} value={value}>
      <SelectTrigger aria-label="Component group" className={styles.groupSelect()}>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {filterChoices.map((choice) => (
          <SelectItem key={choice.value} value={choice.value}>
            {choice.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}

function GalleryEmpty({ isShown, query, onClear }: GalleryEmptyProps) {
  const transition = useFadeTransition();

  return (
    <AnimatePresence initial={false}>
      {isShown ? (
        <motion.div {...fadeIn} className={styles.empty()} key="empty" transition={transition}>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <MagnifierIcon aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>No components match</EmptyTitle>
              <EmptyDescription>{`Nothing matches "${query}" here. Try another word or clear the search.`}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button onClick={onClear} variant="gray">
                Clear search
              </Button>
            </EmptyContent>
          </Empty>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function filterOf(groupParam: string | null) {
  const group = Object.values(ComponentGroup).find((value) => value === groupParam);
  return group ?? GroupFilter.All;
}

function GalleryBody({ readyHrefs, initialFilter }: GalleryBodyProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const entries = filterCatalog(query, filter);
  const isEmpty = entries.length === 0;

  function clearSearch() {
    setQuery("");
    setFilter(GroupFilter.All);
  }

  return (
    <div className={styles.root()}>
      <div className={styles.controls()}>
        <div className={styles.searchRow()}>
          <GallerySearch onQueryChange={setQuery} query={query} />
          <GroupSelect onValueChange={setFilter} value={filter} />
        </div>
        <p aria-live="polite" className={styles.status()}>
          {countLabelOf(entries.length)}
        </p>
      </div>
      <GalleryEmpty isShown={isEmpty} onClear={clearSearch} query={query} />
      <ul className={styles.grid()}>
        {entries.map((entry) => (
          <GalleryCard entry={entry} isReady={readyHrefs.includes(hrefOf(entry))} key={entry.slug} />
        ))}
      </ul>
    </div>
  );
}

function GalleryFromSearchParams({ readyHrefs }: GalleryProps) {
  const initialFilter = filterOf(useSearchParams().get("group"));
  return <GalleryBody initialFilter={initialFilter} key={initialFilter} readyHrefs={readyHrefs} />;
}

export function Gallery({ readyHrefs }: GalleryProps) {
  return (
    <Suspense fallback={<GalleryBody initialFilter={GroupFilter.All} readyHrefs={readyHrefs} />}>
      <GalleryFromSearchParams readyHrefs={readyHrefs} />
    </Suspense>
  );
}
