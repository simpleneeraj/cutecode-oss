import { Folder } from "@cutecode/ui/tactile/folder";
import { FolderItems } from "@cutecode/ui/tactile/folder-items";
import { FolderItem } from "@cutecode/ui/tactile/folder-items/style";
import { Fragment } from "react";

export function FolderItemsDemo() {
  return (
    <Fragment>
      <Folder count="3 items" title="Documents">
        <FolderItems items={[FolderItem.Paper, FolderItem.Paper, FolderItem.Paper]} />
      </Folder>
      <Folder count="3 items" title="Photos">
        <FolderItems items={[FolderItem.Photo, FolderItem.AccentPhoto, FolderItem.Photo]} />
      </Folder>
    </Fragment>
  );
}
