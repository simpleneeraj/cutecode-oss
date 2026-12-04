"use client";

import { PageControl } from "@cutecode/ui/tactile/page-control";
import { BathIcon } from "@solar-icons/react/linear/bath";
import { BedIcon } from "@solar-icons/react/linear/bed";
import { ChefHatIcon } from "@solar-icons/react/linear/chef-hat";
import { MountainsIcon } from "@solar-icons/react/linear/mountains";
import { SofaIcon } from "@solar-icons/react/linear/sofa";
import { type UIEvent, useState } from "react";

import { pageControlGalleryStyles } from "./gallery.style";

const photos = [
  { name: "Living room", icon: SofaIcon },
  { name: "Kitchen", icon: ChefHatIcon },
  { name: "Bedroom", icon: BedIcon },
  { name: "Bathroom", icon: BathIcon },
  { name: "Lake view", icon: MountainsIcon },
];

const styles = pageControlGalleryStyles();

function readPhotoIndex(strip: HTMLDivElement) {
  return Math.round(Math.abs(strip.scrollLeft) / strip.clientWidth);
}

export function PageControlGallery() {
  const [current, setCurrent] = useState(0);

  function syncPhoto(event: UIEvent<HTMLDivElement>) {
    setCurrent(readPhotoIndex(event.currentTarget));
  }

  return (
    <div className={styles.root()}>
      <div className={styles.frame()}>
        <div aria-label="Cabin photos" className={styles.strip()} onScroll={syncPhoto} role="region" tabIndex={0}>
          {photos.map((photo) => {
            const PhotoIcon = photo.icon;
            return (
              <div className={styles.photo()} key={photo.name}>
                <PhotoIcon aria-hidden="true" className={styles.photoIcon()} />
                <span className={styles.photoName()}>{photo.name}</span>
              </div>
            );
          })}
        </div>
        <div className={styles.dots()}>
          <PageControl count={photos.length} current={current} />
        </div>
      </div>
      <div className={styles.details()}>
        <div className={styles.text()}>
          <span className={styles.name()}>Pine Hollow cabin</span>
          <span className={styles.place()}>Lake Tahoe, California</span>
        </div>
        <span className={styles.price()}>$184 a night</span>
      </div>
    </div>
  );
}
