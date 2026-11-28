"use client";

import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import type { FullSearchTriggerProps } from "fumadocs-ui/layouts/shared/slots/search-trigger";

import { chromeStyles } from "./style";

const styles = chromeStyles();

export function SearchField({ hideIfDisabled }: FullSearchTriggerProps) {
  const { enabled, hotKey, setOpenSearch } = useSearchContext();
  const isHidden = hideIfDisabled && !enabled;
  if (isHidden) {
    return null;
  }

  return (
    <button className={styles.searchField()} data-search-full="" onClick={() => setOpenSearch(true)} type="button">
      <MagnifierIcon aria-hidden="true" className={styles.searchIcon()} />
      <span className={styles.searchLabel()}>Search docs</span>
      <KbdGroup aria-hidden="true">
        {hotKey.map((key, index) => (
          <Kbd key={index}>{key.display}</Kbd>
        ))}
      </KbdGroup>
    </button>
  );
}
