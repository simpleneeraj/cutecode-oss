"use client";

import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { useSearchContext } from "fumadocs-ui/contexts/search";

import { siteHeaderStyles } from "./style";

const styles = siteHeaderStyles();

export function SearchTrigger() {
  const { enabled, hotKey, setOpenSearch } = useSearchContext();
  if (!enabled) {
    return null;
  }

  return (
    <button aria-label="Search docs" className={styles.search()} onClick={() => setOpenSearch(true)} type="button">
      <MagnifierIcon aria-hidden="true" className={styles.searchIcon()} />
      <span aria-hidden="true" className={styles.searchLabel()}>
        Search docs
      </span>
      <span aria-hidden="true" className={styles.searchKeys()}>
        <KbdGroup>
          {hotKey.map((key, index) => (
            <Kbd key={index}>{key.display}</Kbd>
          ))}
        </KbdGroup>
      </span>
    </button>
  );
}
