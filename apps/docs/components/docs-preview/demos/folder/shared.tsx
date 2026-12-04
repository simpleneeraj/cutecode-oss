import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@cutecode/ui/components/avatar";
import { Folder } from "@cutecode/ui/tactile/folder";
import { FolderBadge } from "@cutecode/ui/tactile/folder-badge";
import { FolderItems } from "@cutecode/ui/tactile/folder-items";
import { FolderItem } from "@cutecode/ui/tactile/folder-items/style";
import { Tone } from "@cutecode/ui/tactile/tone";

const sharedFolders = [
  {
    title: "Launch assets",
    count: "32 items",
    tone: Tone.Accent,
    items: [FolderItem.Photo, FolderItem.AccentPhoto, FolderItem.Paper],
    newFiles: 5,
    people: ["MR", "JO"],
    extraPeople: 4,
  },
  {
    title: "Contracts",
    count: "7 items",
    tone: Tone.Gray,
    items: [FolderItem.Paper, FolderItem.Paper],
    newFiles: 0,
    people: ["AK"],
    extraPeople: 0,
  },
  {
    title: "Brand kit",
    count: "15 items",
    tone: Tone.Neutral,
    items: [FolderItem.AccentPhoto, FolderItem.Paper, FolderItem.Photo],
    newFiles: 1,
    people: ["SL", "DT"],
    extraPeople: 1,
  },
];

function readPeopleLabel(peopleCount: number) {
  if (peopleCount === 1) {
    return "Shared with 1 person";
  }
  return `Shared with ${peopleCount} people`;
}

export function FolderShared() {
  return (
    <div className="grid w-full max-w-md min-w-0 grid-cols-3 gap-4">
      {sharedFolders.map((folder) => {
        const hasExtraPeople = folder.extraPeople > 0;
        return (
          <div className="flex min-w-0 flex-col items-center gap-3" key={folder.title}>
            <Folder count={folder.count} title={folder.title} tone={folder.tone}>
              <FolderItems items={folder.items} />
              <FolderBadge value={folder.newFiles} />
            </Folder>
            <AvatarGroup aria-label={readPeopleLabel(folder.people.length + folder.extraPeople)} role="img">
              {folder.people.map((initials) => (
                <Avatar aria-hidden="true" key={initials}>
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              ))}
              {hasExtraPeople ? <AvatarGroupCount aria-hidden="true">+{folder.extraPeople}</AvatarGroupCount> : null}
            </AvatarGroup>
          </div>
        );
      })}
    </div>
  );
}
