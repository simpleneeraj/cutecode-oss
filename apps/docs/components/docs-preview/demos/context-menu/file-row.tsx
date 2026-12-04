"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@cutecode/ui/components/context-menu";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { FileTextIcon } from "@solar-icons/react/linear/file-text";
import { PenIcon } from "@solar-icons/react/linear/pen";
import { TrashBinTrashIcon } from "@solar-icons/react/linear/trash-bin-trash";
import { useState } from "react";

type StoredFile = { id: string; name: string; size: string; edited: string };

const startingFiles: StoredFile[] = [
  { id: "budget", name: "Q4 budget review.xlsx", size: "84 KB", edited: "Edited today" },
  { id: "launch", name: "Spring launch plan with partner notes.pdf", size: "2.1 MB", edited: "Edited yesterday" },
  { id: "brief", name: "Brand brief.docx", size: "312 KB", edited: "Edited Nov 28" },
];

function copyFile(file: StoredFile): StoredFile {
  return { ...file, id: `${file.id}-copy-${Date.now()}`, name: `Copy of ${file.name}`, edited: "Edited just now" };
}

function FileRow({
  file,
  onCopy,
  onTrash,
}: {
  file: StoredFile;
  onCopy: () => void;
  onTrash: () => void;
}) {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        className="flex min-w-0 items-center gap-3 rounded-control px-3 py-2.5 outline-none select-none focus-visible:shadow-focus data-popup-open:bg-accent"
        render={<li />}
        tabIndex={0}
      >
        <FileTextIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-density-subheadline font-medium">{file.name}</span>
          <span className="truncate text-density-footnote text-muted-foreground">
            {file.size}, {file.edited}
          </span>
        </div>
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem>
          <PenIcon aria-hidden="true" />
          Rename
        </ContextMenuItem>
        <ContextMenuItem onClick={onCopy}>
          <CopyIcon aria-hidden="true" />
          Make a copy
        </ContextMenuItem>
        <ContextMenuItem>
          <DownloadMinimalisticIcon aria-hidden="true" />
          Download
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem onClick={onTrash} variant="destructive">
          <TrashBinTrashIcon aria-hidden="true" />
          Move to trash
        </ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}

export function ContextMenuFileRow() {
  const [files, setFiles] = useState(startingFiles);

  function addCopy(file: StoredFile) {
    setFiles((current) => [...current, copyFile(file)]);
  }

  function trashFile(id: string) {
    setFiles((current) => current.filter((file) => file.id !== id));
  }

  if (files.length === 0) {
    return (
      <div className="flex w-full max-w-sm flex-col items-center gap-3 text-center">
        <p className="text-density-subheadline text-muted-foreground">Every file is in the trash.</p>
        <Button onClick={() => setFiles(startingFiles)} size="sm" variant="gray">
          Restore files
        </Button>
      </div>
    );
  }

  return (
    <ul aria-label="Files in Marketing" className="flex w-full max-w-sm min-w-0 flex-col gap-1">
      {files.map((file) => (
        <FileRow file={file} key={file.id} onCopy={() => addCopy(file)} onTrash={() => trashFile(file.id)} />
      ))}
    </ul>
  );
}
