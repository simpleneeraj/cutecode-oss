import { ContextMenu, ContextMenuTrigger } from "@cutecode/ui/components/context-menu";

export function ContextMenuThumbnail() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-full max-w-72 items-center justify-center rounded-density-surface border border-dashed p-4 text-center text-density-subheadline text-muted-foreground outline-none select-none focus-visible:shadow-focus">
        Right-click here
      </ContextMenuTrigger>
    </ContextMenu>
  );
}
