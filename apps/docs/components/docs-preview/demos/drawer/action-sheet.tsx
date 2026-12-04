"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerMenu,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerMenuTrigger,
  DrawerPanel,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { FileTextIcon } from "@solar-icons/react/linear/file-text";
import { FolderWithFilesIcon } from "@solar-icons/react/linear/folder-with-files";
import { LinkIcon } from "@solar-icons/react/linear/link";
import { MenuDotsIcon } from "@solar-icons/react/linear/menu-dots";
import { TrashBinTrashIcon } from "@solar-icons/react/linear/trash-bin-trash";
import { useState } from "react";

import { drawerActionSheetStyles } from "./action-sheet.style";

enum Folder {
  Finance = "finance",
  Planning = "planning",
  Archive = "archive",
}

const folderOptions = [
  { value: Folder.Finance, label: "Finance" },
  { value: Folder.Planning, label: "Planning 2027" },
  { value: Folder.Archive, label: "Archive" },
];

const fileName = "Q4 budget.xlsx";

const styles = drawerActionSheetStyles();

function readFolder(value: unknown) {
  return folderOptions.find((option) => option.value === value) ?? folderOptions[0];
}

function MoveToFolder({ onMove }: { onMove: (folderLabel: string) => void }) {
  const [folder, setFolder] = useState(Folder.Finance);

  return (
    <Drawer>
      <DrawerMenuTrigger>
        <FolderWithFilesIcon aria-hidden="true" />
        Move to folder
      </DrawerMenuTrigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Move to folder</DrawerTitle>
          <DrawerDescription>{fileName}</DrawerDescription>
        </DrawerHeader>
        <DrawerPanel>
          <DrawerMenu>
            <DrawerMenuGroup>
              <DrawerMenuGroupLabel>Folders</DrawerMenuGroupLabel>
              <DrawerMenuRadioGroup onValueChange={(value) => setFolder(readFolder(value).value)} value={folder}>
                {folderOptions.map((option) => (
                  <DrawerMenuRadioItem key={option.value} value={option.value}>
                    {option.label}
                  </DrawerMenuRadioItem>
                ))}
              </DrawerMenuRadioGroup>
            </DrawerMenuGroup>
          </DrawerMenu>
        </DrawerPanel>
        <DrawerFooter>
          <DrawerPrimitive.Close onClick={() => onMove(readFolder(folder).label)} render={<Button />}>
            Move here
          </DrawerPrimitive.Close>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}

export function DrawerActionSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState("");

  function finish(message: string) {
    setStatus(message);
    setIsOpen(false);
  }

  return (
    <div className={styles.root()}>
      <div className={styles.file()}>
        <FileTextIcon aria-hidden="true" className={styles.fileIcon()} />
        <div className={styles.fileText()}>
          <span className={styles.fileName()}>{fileName}</span>
          <span className={styles.fileMeta()}>Edited 2 hours ago by Priya</span>
        </div>
        <Drawer onOpenChange={setIsOpen} open={isOpen}>
          <DrawerPrimitive.Trigger
            render={<Button aria-label={`More actions for ${fileName}`} size="icon" variant="ghost" />}
          >
            <MenuDotsIcon aria-hidden="true" />
          </DrawerPrimitive.Trigger>
          <DrawerPopup>
            <DrawerHeader>
              <DrawerTitle>{fileName}</DrawerTitle>
              <DrawerDescription>Spreadsheet, 248 KB</DrawerDescription>
            </DrawerHeader>
            <DrawerPanel>
              <DrawerMenu>
                <DrawerMenuItem onClick={() => finish("Link copied")}>
                  <LinkIcon aria-hidden="true" />
                  Copy link
                </DrawerMenuItem>
                <DrawerMenuItem onClick={() => finish(`Made a copy of ${fileName}`)}>
                  <CopyIcon aria-hidden="true" />
                  Make a copy
                </DrawerMenuItem>
                <MoveToFolder onMove={(folderLabel) => finish(`Moved to ${folderLabel}`)} />
                <DrawerMenuSeparator />
                <DrawerMenuItem onClick={() => finish("Moved to trash")} variant="destructive">
                  <TrashBinTrashIcon aria-hidden="true" />
                  Delete
                </DrawerMenuItem>
              </DrawerMenu>
            </DrawerPanel>
          </DrawerPopup>
        </Drawer>
      </div>
      <p aria-live="polite" className={styles.status()}>
        {status}
      </p>
    </div>
  );
}
