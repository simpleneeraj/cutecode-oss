import { Button } from "@cutecode/ui/components/button";
import { Group, GroupSeparator } from "@cutecode/ui/components/group";
import { LinkMinimalisticIcon } from "@solar-icons/react/linear/link-minimalistic";
import { TextBoldIcon } from "@solar-icons/react/linear/text-bold";
import { TextItalicIcon } from "@solar-icons/react/linear/text-italic";
import { TextUnderlineIcon } from "@solar-icons/react/linear/text-underline";

export function ButtonToolbar() {
  return (
    <Group aria-label="Text format">
      <Button aria-label="Bold" size="icon" variant="outline">
        <TextBoldIcon aria-hidden="true" />
      </Button>
      <Button aria-label="Italic" size="icon" variant="outline">
        <TextItalicIcon aria-hidden="true" />
      </Button>
      <Button aria-label="Underline" size="icon" variant="outline">
        <TextUnderlineIcon aria-hidden="true" />
      </Button>
      <GroupSeparator />
      <Button aria-label="Add link" size="icon" variant="outline">
        <LinkMinimalisticIcon aria-hidden="true" />
      </Button>
    </Group>
  );
}
