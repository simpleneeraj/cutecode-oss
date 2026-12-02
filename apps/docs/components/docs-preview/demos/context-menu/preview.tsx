import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@cutecode/ui/components/context-menu";

export function ContextMenuPreview() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        className="flex h-36 w-full max-w-72 items-center justify-center rounded-density-surface border border-dashed p-4 text-center text-density-subheadline text-muted-foreground outline-none select-none focus-visible:shadow-focus"
        tabIndex={0}
      >
        Right-click or long-press here
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem>
          Copy
          <ContextMenuShortcut>Cmd C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Duplicate
          <ContextMenuShortcut>Cmd D</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
