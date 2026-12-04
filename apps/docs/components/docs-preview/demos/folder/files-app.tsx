"use client";

import { Button } from "@cutecode/ui/components/button";
import { Folder } from "@cutecode/ui/tactile/folder";
import { FolderBadge } from "@cutecode/ui/tactile/folder-badge";
import { FolderItems } from "@cutecode/ui/tactile/folder-items";
import { FolderItem } from "@cutecode/ui/tactile/folder-items/style";
import { FolderSticker } from "@cutecode/ui/tactile/folder-sticker";
import { Tone } from "@cutecode/ui/tactile/tone";
import { AddFolderIcon } from "@solar-icons/react/linear/add-folder";
import { BillListIcon } from "@solar-icons/react/linear/bill-list";
import { DocumentTextIcon } from "@solar-icons/react/linear/document-text";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { useState } from "react";

const folderLimit = { saved: 3, total: 6 };

function readNewFolderTitle(position: number) {
  if (position === 1) {
    return "Untitled folder";
  }
  return `Untitled folder ${position}`;
}

export function FolderFilesApp() {
  const [newFolders, setNewFolders] = useState<string[]>([]);
  const folderCount = folderLimit.saved + newFolders.length;
  const isFull = folderCount >= folderLimit.total;

  function addFolder() {
    setNewFolders([...newFolders, readNewFolderTitle(newFolders.length + 1)]);
  }

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-title3 font-semibold text-foreground">Files</span>
          <span className="text-footnote text-muted-foreground">{folderCount} folders</span>
        </div>
        <Button disabled={isFull} onClick={addFolder} size="sm" variant="gray">
          <AddFolderIcon aria-hidden="true" />
          New folder
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-x-4 gap-y-5">
        <Folder count="18 items" front={<FolderSticker icon={DocumentTextIcon} />} title="Documents">
          <FolderItems items={[FolderItem.Paper, FolderItem.Paper, FolderItem.Paper]} />
        </Folder>
        <Folder
          count="64 items"
          front={<FolderSticker icon={GalleryIcon} tone={Tone.Accent} />}
          title="Screenshots"
          tone={Tone.Accent}
        >
          <FolderItems items={[FolderItem.Photo, FolderItem.AccentPhoto, FolderItem.Photo]} />
          <FolderBadge value={4} />
        </Folder>
        <Folder count="9 items" front={<FolderSticker icon={BillListIcon} tone={Tone.Gray} />} title="Invoices" tone={Tone.Gray}>
          <FolderItems items={[FolderItem.Paper, FolderItem.Paper]} />
        </Folder>
        {newFolders.map((title) => (
          <Folder count="Empty" key={title} title={title} />
        ))}
      </div>
    </div>
  );
}
