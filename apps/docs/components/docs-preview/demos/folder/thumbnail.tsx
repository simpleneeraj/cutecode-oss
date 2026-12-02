import { Folder } from "@cutecode/ui/tactile/folder";
import { FolderBadge } from "@cutecode/ui/tactile/folder-badge";
import { FolderItems } from "@cutecode/ui/tactile/folder-items";
import { FolderItem } from "@cutecode/ui/tactile/folder-items/style";
import { FolderSticker } from "@cutecode/ui/tactile/folder-sticker";
import { Tone } from "@cutecode/ui/tactile/tone";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";

export function FolderThumbnail() {
  return (
    <Folder
      count="12 items"
      front={<FolderSticker icon={GalleryIcon} tone={Tone.Neutral} />}
      title="Screenshots"
      tone={Tone.Neutral}
    >
      <FolderItems items={[FolderItem.Paper, FolderItem.Photo, FolderItem.AccentPhoto]} />
      <FolderBadge value={3} />
    </Folder>
  );
}
