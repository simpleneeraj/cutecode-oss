"use client";

import { Widget5Icon } from "@solar-icons/react/linear/widget-5";
import Link from "next/link";
import { useCallback, useState } from "react";

import { type CatalogEntry, ComponentGroup, hrefOf } from "./catalog";
import { StageFit } from "./stage-fit";
import { galleryStyles, ThumbnailScale, thumbnailStyles } from "./style";

type GalleryCardProps = {
  entry: CatalogEntry;
  isReady: boolean;
};

type CardThumbnailProps = {
  entry: CatalogEntry;
  isNear: boolean;
};

const nearViewportMargin = "240px";

const styles = galleryStyles();

function useNearViewport() {
  const [isNear, setIsNear] = useState(false);

  const observe = useCallback((element: HTMLElement | null) => {
    if (element === null) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries.some((entry) => entry.isIntersecting);
        if (!isIntersecting) {
          return;
        }
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: nearViewportMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { isNear, observe };
}

function scaleOf(entry: CatalogEntry) {
  const isCalendar = entry.group === ComponentGroup.Calendar;
  if (isCalendar) {
    return ThumbnailScale.Calendar;
  }
  return ThumbnailScale.Component;
}

function CardThumbnail({ entry, isNear }: CardThumbnailProps) {
  const Thumbnail = entry.thumbnail;
  const isMissing = Thumbnail === undefined;
  if (!isNear) {
    return null;
  }
  if (isMissing) {
    return <Widget5Icon aria-hidden="true" className={styles.placeholder()} />;
  }
  return (
    <StageFit>
      <div className={thumbnailStyles({ scale: scaleOf(entry) })}>
        <Thumbnail />
      </div>
    </StageFit>
  );
}

function CardName({ entry, isReady }: GalleryCardProps) {
  if (!isReady) {
    return <span className={styles.name()}>{entry.name}</span>;
  }
  return (
    <Link className={styles.name()} href={hrefOf(entry)}>
      {entry.name}
    </Link>
  );
}

export function GalleryCard({ entry, isReady }: GalleryCardProps) {
  const { isNear, observe } = useNearViewport();

  return (
    <li className={styles.card()}>
      <div aria-hidden="true" className={styles.stage()} inert ref={observe}>
        <CardThumbnail entry={entry} isNear={isNear} />
      </div>
      <div className={styles.body()}>
        <CardName entry={entry} isReady={isReady} />
        <p className={styles.description()}>{entry.description}</p>
      </div>
    </li>
  );
}
