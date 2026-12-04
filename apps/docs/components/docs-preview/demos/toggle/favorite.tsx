"use client";

import { Toggle } from "@cutecode/ui/components/toggle";
import { HeartIcon as HeartFilledIcon } from "@solar-icons/react/bold/heart";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { useState } from "react";

import { toggleFavoriteStyles } from "./favorite.style";

const styles = toggleFavoriteStyles();

export function ToggleFavorite() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className={styles.card()}>
      <div className={styles.text()}>
        <span className={styles.title()}>Linen overshirt</span>
        <span className={styles.detail()}>Sand, size M · $64</span>
      </div>
      <Toggle aria-label="Save to favorites" onPressedChange={setIsFavorite} pressed={isFavorite}>
        {isFavorite ? <HeartFilledIcon aria-hidden="true" /> : <HeartIcon aria-hidden="true" />}
      </Toggle>
    </div>
  );
}
