"use client";

import { Button } from "@cutecode/ui/components/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import { useState } from "react";

const firstChanges = [
  { id: "themes", text: "Snippets keep their theme when you export them." },
  { id: "fonts", text: "Pick from 6 new code fonts in the editor." },
];

const moreChanges = [
  { id: "shortcuts", text: "Press Cmd or Ctrl and S to save a snippet." },
  { id: "links", text: "Shared links now show a preview image." },
  { id: "padding", text: "Exports now keep the window shadow." },
];

const listClassName = "flex flex-col gap-2 ps-5 text-sm text-muted-foreground list-disc";

export function CollapsibleShowMore() {
  const [open, setOpen] = useState(false);
  const triggerLabel = open ? "Show less" : `Show ${moreChanges.length} more`;

  return (
    <Collapsible className="flex w-full max-w-sm min-w-0 flex-col gap-2" onOpenChange={setOpen} open={open}>
      <h3 className="font-semibold text-foreground">What’s new in 2.4</h3>
      <ul className={listClassName}>
        {firstChanges.map((change) => (
          <li key={change.id}>{change.text}</li>
        ))}
      </ul>
      <CollapsiblePanel>
        <ul className={listClassName}>
          {moreChanges.map((change) => (
            <li key={change.id}>{change.text}</li>
          ))}
        </ul>
      </CollapsiblePanel>
      <CollapsibleTrigger className="self-start" render={<Button size="sm" variant="plain" />}>
        {triggerLabel}
      </CollapsibleTrigger>
    </Collapsible>
  );
}
