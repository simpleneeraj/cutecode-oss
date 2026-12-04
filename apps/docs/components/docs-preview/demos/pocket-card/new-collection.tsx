"use client";

import { Button } from "@cutecode/ui/components/button";
import { PocketCard } from "@cutecode/ui/tactile/pocket-card";
import { Tone } from "@cutecode/ui/tactile/tone";
import { AddSquareIcon } from "@solar-icons/react/linear/add-square";
import { useState } from "react";

import { pocketCardNewCollectionStyles } from "./new-collection.style";

const collectionLimit = { saved: 1, total: 3 };

const styles = pocketCardNewCollectionStyles();

function readNewCollectionTitle(position: number) {
  if (position === 1) {
    return "Untitled collection";
  }
  return `Untitled collection ${position}`;
}

export function PocketCardNewCollection() {
  const [newCollections, setNewCollections] = useState<string[]>([]);
  const collectionCount = collectionLimit.saved + newCollections.length;
  const isFull = collectionCount >= collectionLimit.total;

  function addCollection() {
    setNewCollections([...newCollections, readNewCollectionTitle(newCollections.length + 1)]);
  }

  return (
    <div className={styles.root()}>
      <div className={styles.header()}>
        <div className={styles.heading()}>
          <p className={styles.title()}>Snippets</p>
          <p className={styles.detail()}>
            {collectionCount} of {collectionLimit.total} collections
          </p>
        </div>
        <Button disabled={isFull} onClick={addCollection} size="sm" variant="gray">
          <AddSquareIcon aria-hidden="true" />
          New collection
        </Button>
      </div>
      <div className={styles.cards()}>
        <PocketCard caption="Updated today" chips={["React", "Hooks"]} meta="12 snippets" title="Frontend" />
        {newCollections.map((title) => (
          <PocketCard caption="Add your first snippet" key={title} meta="0 snippets" title={title} tone={Tone.Gray} />
        ))}
      </div>
    </div>
  );
}
