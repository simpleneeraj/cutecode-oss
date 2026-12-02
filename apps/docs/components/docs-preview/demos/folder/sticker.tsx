import { Folder } from "@cutecode/ui/tactile/folder";
import { FolderSticker } from "@cutecode/ui/tactile/folder-sticker";
import { Tone } from "@cutecode/ui/tactile/tone";
import { MusicNoteIcon } from "@solar-icons/react/linear/music-note";

export function FolderStickerDemo() {
  return (
    <Folder
      count="20 songs"
      front={<FolderSticker icon={MusicNoteIcon} tone={Tone.Accent} />}
      title="Music"
      tone={Tone.Accent}
    />
  );
}
