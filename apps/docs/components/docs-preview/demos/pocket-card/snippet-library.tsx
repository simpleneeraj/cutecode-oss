"use client";

import { PocketCard } from "@cutecode/ui/tactile/pocket-card";
import { Tone } from "@cutecode/ui/tactile/tone";
import { useState } from "react";

import { pocketCardSnippetLibraryStyles } from "./snippet-library.style";

enum Collection {
  Frontend = "Frontend",
  Backend = "Backend",
  DesignTokens = "Design tokens",
  Scripts = "Scripts",
}

const collections = [
  { title: Collection.Frontend, count: 12, chips: ["React", "Hooks"], caption: "Updated today" },
  { title: Collection.Backend, count: 8, chips: ["Node", "Postgres"], caption: "Updated yesterday" },
  { title: Collection.DesignTokens, count: 5, chips: ["CSS"], caption: "Updated 3 days ago" },
  { title: Collection.Scripts, count: 21, chips: ["Bash", "Git"], caption: "Updated last week" },
];

const styles = pocketCardSnippetLibraryStyles();

export function PocketCardSnippetLibrary() {
  const [openCollection, setOpenCollection] = useState(Collection.Frontend);
  const openCount = collections.find(({ title }) => title === openCollection)?.count ?? 0;

  return (
    <div className={styles.root()}>
      <div className={styles.header()}>
        <p className={styles.title()}>Collections</p>
        <p className={styles.detail()}>{collections.length} collections</p>
      </div>
      <div aria-label="Collections" className={styles.strip()} role="group">
        {collections.map(({ title, count, chips, caption }) => {
          const isOpen = title === openCollection;
          return (
            <div className={styles.collection()} key={title}>
              <PocketCard
                caption={caption}
                chips={chips}
                meta={`${count} snippets`}
                title={title}
                tone={isOpen ? Tone.Accent : Tone.Neutral}
              />
              <button
                aria-label={title}
                aria-pressed={isOpen}
                className={styles.select()}
                onClick={() => setOpenCollection(title)}
                type="button"
              />
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className={styles.status()}>
        Showing {openCount} snippets from {openCollection}.
      </p>
    </div>
  );
}
