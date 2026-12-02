import { Folder } from "@cutecode/ui/tactile/folder";
import { FolderItems } from "@cutecode/ui/tactile/folder-items";
import { FolderItem } from "@cutecode/ui/tactile/folder-items/style";

export function FolderUsage() {
  return (
    <Folder count="3 items" title="Notes">
      <FolderItems items={[FolderItem.Paper, FolderItem.Paper, FolderItem.Paper]} />
    </Folder>
  );
}
