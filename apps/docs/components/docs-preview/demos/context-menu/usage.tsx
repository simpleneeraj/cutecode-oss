import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuTrigger,
} from "@cutecode/ui/components/context-menu";

export function ContextMenuUsage() {
  return (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0}>Snippet card</ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem>Copy</ContextMenuItem>
        <ContextMenuItem>Rename</ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
