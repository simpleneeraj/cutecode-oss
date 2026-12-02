import { DocumentTextIcon } from "@solar-icons/react/linear/document-text";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { StarIcon } from "@solar-icons/react/linear/star";

const items = [
  { name: "All snippets", icon: DocumentTextIcon },
  { name: "Starred", icon: StarIcon },
  { name: "Landing page", icon: FolderIcon },
];

export function SidebarThumbnail() {
  return (
    <div className="flex h-36 w-64 overflow-hidden rounded-density-surface edge bg-background">
      <div className="flex w-36 flex-col gap-1 border-e bg-card p-2">
        {items.map((item, index) => (
          <div
            className="flex h-7 items-center gap-2 rounded-density-control px-2 text-density-footnote data-active:bg-foreground/7"
            data-active={index === 0 || undefined}
            key={item.name}
          >
            <item.icon aria-hidden="true" className="size-3.5 shrink-0 opacity-80" />
            <span className="truncate">{item.name}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="h-2 w-3/4 rounded-full bg-muted" />
        <div className="h-2 w-1/2 rounded-full bg-muted" />
      </div>
    </div>
  );
}
