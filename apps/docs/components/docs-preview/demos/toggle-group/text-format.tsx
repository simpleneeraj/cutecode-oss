"use client";

import { Card, CardPanel } from "@cutecode/ui/components/card";
import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { TextAlignCenterIcon } from "@solar-icons/react/linear/text-align-center";
import { TextAlignLeftIcon } from "@solar-icons/react/linear/text-align-left";
import { TextAlignRightIcon } from "@solar-icons/react/linear/text-align-right";
import { TextBoldIcon } from "@solar-icons/react/linear/text-bold";
import { TextItalicIcon } from "@solar-icons/react/linear/text-italic";
import { TextUnderlineIcon } from "@solar-icons/react/linear/text-underline";
import { type ReactNode, useState } from "react";
import { toggleGroupTextFormatStyles } from "./text-format.style";

enum TextStyle {
  Bold = "bold",
  Italic = "italic",
  Underline = "underline",
}

enum TextAlign {
  Start = "start",
  Center = "center",
  End = "end",
}

type FormatToggleProps = {
  value: string;
  label: string;
  children: ReactNode;
};

function FormatToggle({ value, label, children }: FormatToggleProps) {
  return (
    <Tooltip>
      <TooltipTrigger render={<ToggleGroupItem aria-label={label} value={value} />}>{children}</TooltipTrigger>
      <TooltipPopup>{label}</TooltipPopup>
    </Tooltip>
  );
}

function findAlign(values: string[]) {
  return Object.values(TextAlign).find((align) => values.includes(align));
}

export function ToggleGroupTextFormat() {
  const [textStyles, setTextStyles] = useState<string[]>([TextStyle.Bold]);
  const [align, setAlign] = useState(TextAlign.Start);

  function changeAlign(values: string[]) {
    const nextAlign = findAlign(values);
    if (!nextAlign) {
      return;
    }
    setAlign(nextAlign);
  }

  const styles = toggleGroupTextFormatStyles({
    bold: textStyles.includes(TextStyle.Bold),
    italic: textStyles.includes(TextStyle.Italic),
    underline: textStyles.includes(TextStyle.Underline),
    align,
  });

  return (
    <Card className={styles.card()}>
      <CardPanel className={styles.panel()}>
        <div className={styles.toolbar()}>
          <ToggleGroup aria-label="Text style" multiple onValueChange={setTextStyles} size="sm" value={textStyles}>
            <FormatToggle label="Bold" value={TextStyle.Bold}>
              <TextBoldIcon aria-hidden="true" />
            </FormatToggle>
            <FormatToggle label="Italic" value={TextStyle.Italic}>
              <TextItalicIcon aria-hidden="true" />
            </FormatToggle>
            <FormatToggle label="Underline" value={TextStyle.Underline}>
              <TextUnderlineIcon aria-hidden="true" />
            </FormatToggle>
          </ToggleGroup>
          <ToggleGroup aria-label="Text align" onValueChange={changeAlign} size="sm" value={[align]}>
            <FormatToggle label="Align start" value={TextAlign.Start}>
              <TextAlignLeftIcon aria-hidden="true" />
            </FormatToggle>
            <FormatToggle label="Align center" value={TextAlign.Center}>
              <TextAlignCenterIcon aria-hidden="true" />
            </FormatToggle>
            <FormatToggle label="Align end" value={TextAlign.End}>
              <TextAlignRightIcon aria-hidden="true" />
            </FormatToggle>
          </ToggleGroup>
        </div>
        <p className={styles.note()}>
          Release notes go out every Friday. Say what changed, who it helps and how to try it.
        </p>
      </CardPanel>
    </Card>
  );
}
