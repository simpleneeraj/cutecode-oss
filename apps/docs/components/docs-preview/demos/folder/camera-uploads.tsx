"use client";

import { Button } from "@cutecode/ui/components/button";
import { Folder } from "@cutecode/ui/tactile/folder";
import { FolderBadge } from "@cutecode/ui/tactile/folder-badge";
import { FolderItems } from "@cutecode/ui/tactile/folder-items";
import { FolderItem } from "@cutecode/ui/tactile/folder-items/style";
import { FolderSticker } from "@cutecode/ui/tactile/folder-sticker";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CameraIcon } from "@solar-icons/react/linear/camera";
import { GalleryAddIcon } from "@solar-icons/react/linear/gallery-add";
import { useState } from "react";

const photoOrder = [FolderItem.Photo, FolderItem.AccentPhoto, FolderItem.Photo];

function readPhotoCount(photoCount: number) {
  if (photoCount === 0) {
    return "No photos yet";
  }
  if (photoCount === 1) {
    return "1 photo";
  }
  return `${photoCount} photos`;
}

export function FolderCameraUploads() {
  const [photoCount, setPhotoCount] = useState(0);
  const [unseenCount, setUnseenCount] = useState(0);

  function importPhoto() {
    setPhotoCount(photoCount + 1);
    setUnseenCount(unseenCount + 1);
  }

  return (
    <div className="flex w-full max-w-60 min-w-0 flex-col items-center gap-4">
      <Folder
        count={readPhotoCount(photoCount)}
        front={<FolderSticker icon={CameraIcon} tone={Tone.Accent} />}
        title="Camera uploads"
      >
        <FolderItems items={photoOrder.slice(0, photoCount)} />
        <FolderBadge value={unseenCount} />
      </Folder>
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={importPhoto} size="sm">
          <GalleryAddIcon aria-hidden="true" />
          Import photo
        </Button>
        <Button disabled={unseenCount === 0} onClick={() => setUnseenCount(0)} size="sm" variant="gray">
          Mark as seen
        </Button>
      </div>
    </div>
  );
}
