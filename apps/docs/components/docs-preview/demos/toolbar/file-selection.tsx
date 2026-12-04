"use client";

import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@cutecode/ui/components/toolbar";
import { CloseCircleIcon } from "@solar-icons/react/linear/close-circle";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { MoveToFolderIcon } from "@solar-icons/react/linear/move-to-folder";
import { TrashBinTrashIcon } from "@solar-icons/react/linear/trash-bin-trash";
import { useState } from "react";
import { toolbarFileSelectionStyles } from "./file-selection.style";

const styles = toolbarFileSelectionStyles();

const fileCounts = {
  firstSelection: 3,
  folder: 12,
};

function describeSelection(count: number) {
  if (count === 0) {
    return "No files selected";
  }
  if (count === 1) {
    return "1 file selected";
  }
  return `${count} files selected`;
}

export function ToolbarFileSelection() {
  const [selectedCount, setSelectedCount] = useState(fileCounts.firstSelection);
  const hasSelection = selectedCount > 0;

  function clearSelection() {
    setSelectedCount(0);
  }

  function selectAll() {
    setSelectedCount(fileCounts.folder);
  }

  return (
    <Toolbar aria-label="Selected files" className={styles.toolbar()}>
      <span aria-live="polite" className={styles.count()}>
        {describeSelection(selectedCount)}
      </span>
      <ToolbarGroup aria-label="File actions" disabled={!hasSelection}>
        <ToolbarButton aria-label="Download">
          <DownloadMinimalisticIcon aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton aria-label="Move to folder">
          <MoveToFolderIcon aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton aria-label="Delete" onClick={clearSelection}>
          <TrashBinTrashIcon aria-hidden="true" />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      {hasSelection ? (
        <ToolbarButton aria-label="Clear selection" onClick={clearSelection}>
          <CloseCircleIcon aria-hidden="true" />
        </ToolbarButton>
      ) : (
        <ToolbarButton onClick={selectAll}>Select all</ToolbarButton>
      )}
    </Toolbar>
  );
}
