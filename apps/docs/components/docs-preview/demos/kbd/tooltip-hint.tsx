import { Button } from "@cutecode/ui/components/button";
import { Group } from "@cutecode/ui/components/group";
import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { LinkMinimalisticIcon } from "@solar-icons/react/linear/link-minimalistic";
import { TextBoldIcon } from "@solar-icons/react/linear/text-bold";
import { TextItalicIcon } from "@solar-icons/react/linear/text-italic";
import type { ReactNode } from "react";

function FormatButton({ label, letter, icon }: { label: string; letter: string; icon: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button aria-label={label} size="icon" variant="outline" />}>{icon}</TooltipTrigger>
      <TooltipPopup>
        <span className="flex items-center gap-2">
          {label}
          <KbdGroup>
            <Kbd>Cmd</Kbd>
            <Kbd>{letter}</Kbd>
          </KbdGroup>
        </span>
      </TooltipPopup>
    </Tooltip>
  );
}

export function KbdTooltipHint() {
  return (
    <Group aria-label="Text format">
      <FormatButton icon={<TextBoldIcon aria-hidden="true" />} label="Bold" letter="B" />
      <FormatButton icon={<TextItalicIcon aria-hidden="true" />} label="Italic" letter="I" />
      <FormatButton icon={<LinkMinimalisticIcon aria-hidden="true" />} label="Add link" letter="L" />
    </Group>
  );
}
