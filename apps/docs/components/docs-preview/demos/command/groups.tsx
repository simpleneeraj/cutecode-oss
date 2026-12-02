"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogPopup,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandSeparator,
} from "@cutecode/ui/components/command";
import { DialogTitle } from "@cutecode/ui/components/dialog";
import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { Fragment, useState } from "react";

type Section = { label: string; items: string[] };

const sections: Section[] = [
  { label: "Snippets", items: ["New snippet", "Duplicate snippet", "Delete snippet"] },
  { label: "Share", items: ["Copy share link", "Export as image"] },
  { label: "App", items: ["Open settings", "Switch theme"] },
];

function CommandSection({ section, onRun }: { section: Section; onRun: () => void }) {
  return (
    <Fragment>
      <CommandGroup items={section.items}>
        <CommandGroupLabel>{section.label}</CommandGroupLabel>
        <CommandCollection>
          {(command: string) => (
            <CommandItem key={command} onClick={onRun} value={command}>
              {command}
            </CommandItem>
          )}
        </CommandCollection>
      </CommandGroup>
      <CommandSeparator />
    </Fragment>
  );
}

function KeyHints() {
  return (
    <CommandFooter>
      <span className="flex items-center gap-1.5">
        <KbdGroup>
          <Kbd>Up</Kbd>
          <Kbd>Down</Kbd>
        </KbdGroup>
        Move
      </span>
      <span className="flex items-center gap-1.5">
        <Kbd>Enter</Kbd>
        Run
      </span>
    </CommandFooter>
  );
}

export function CommandGroups() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Fragment>
      <Button onClick={() => setIsOpen(true)} variant="outline">
        Open grouped commands
      </Button>
      <CommandDialog onOpenChange={setIsOpen} open={isOpen}>
        <CommandDialogPopup>
          <DialogTitle className="sr-only">Commands</DialogTitle>
          <Command items={sections}>
            <CommandInput aria-label="Search commands" placeholder="Search commands…" />
            <CommandPanel>
              <CommandEmpty>No commands match.</CommandEmpty>
              <CommandList>
                {(section: Section) => (
                  <CommandSection key={section.label} onRun={() => setIsOpen(false)} section={section} />
                )}
              </CommandList>
            </CommandPanel>
            <KeyHints />
          </Command>
        </CommandDialogPopup>
      </CommandDialog>
    </Fragment>
  );
}
