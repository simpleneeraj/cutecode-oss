import { Toggle } from "@cutecode/ui/components/toggle";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@cutecode/ui/components/toolbar";
import { LinkIcon } from "@solar-icons/react/linear/link";
import { ListIcon } from "@solar-icons/react/linear/list";
import { ListOrderedIcon } from "@solar-icons/react/linear/list-ordered";
import { TextBoldIcon } from "@solar-icons/react/linear/text-bold";
import { TextItalicIcon } from "@solar-icons/react/linear/text-italic";
import { TextUnderlineIcon } from "@solar-icons/react/linear/text-underline";
import { UndoLeftIcon } from "@solar-icons/react/linear/undo-left";
import { UndoRightIcon } from "@solar-icons/react/linear/undo-right";

export function ToolbarEditor() {
  return (
    <Toolbar aria-label="Text formatting">
      <ToolbarGroup aria-label="History">
        <ToolbarButton aria-label="Undo">
          <UndoLeftIcon aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton aria-label="Redo" disabled>
          <UndoRightIcon aria-hidden="true" />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Style">
        <ToolbarButton aria-label="Bold" render={<Toggle defaultPressed />}>
          <TextBoldIcon aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton aria-label="Italic" render={<Toggle />}>
          <TextItalicIcon aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton aria-label="Underline" render={<Toggle />}>
          <TextUnderlineIcon aria-hidden="true" />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Lists">
        <ToolbarButton aria-label="Bulleted list">
          <ListIcon aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton aria-label="Numbered list">
          <ListOrderedIcon aria-hidden="true" />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton aria-label="Add link">
        <LinkIcon aria-hidden="true" />
      </ToolbarButton>
    </Toolbar>
  );
}
