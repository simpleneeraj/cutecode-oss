import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubPopup,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@cutecode/ui/components/context-menu";

export function ContextMenuSubmenu() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        className="flex h-36 w-full max-w-72 items-center justify-center rounded-density-surface border border-dashed p-4 text-center text-density-subheadline text-muted-foreground outline-none select-none focus-visible:shadow-focus"
        tabIndex={0}
      >
        Right-click or long-press the folder
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem>Open</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
          <ContextMenuSubPopup>
            <ContextMenuItem>Work</ContextMenuItem>
            <ContextMenuItem>Personal</ContextMenuItem>
            <ContextMenuItem>Archive</ContextMenuItem>
          </ContextMenuSubPopup>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete folder</ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
