"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Command,
  CommandDialog,
  CommandDialogPopup,
  CommandEmpty,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandShortcut,
} from "@cutecode/ui/components/command";
import { DialogTitle } from "@cutecode/ui/components/dialog";
import { Kbd } from "@cutecode/ui/components/kbd";
import { Fragment, useState } from "react";

const shortcuts: Record<string, string> = {
  "New snippet": "Cmd N",
  "Open settings": "Cmd ,",
  "Copy share link": "Cmd L",
  "Export as image": "Cmd E",
};

const commands = Object.keys(shortcuts);

function CommandCount() {
  return (
    <CommandFooter>
      <span>{commands.length} commands</span>
      <span className="flex items-center gap-1.5">
        <Kbd>Enter</Kbd>
        Run
      </span>
    </CommandFooter>
  );
}

function PaletteLauncher({ lastCommand, onOpen }: { lastCommand: string; onOpen: () => void }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <Button onClick={onOpen} variant="outline">
        Search commands
      </Button>
      <p className="text-density-footnote text-muted-foreground">
        {lastCommand ? `Ran “${lastCommand}”` : "No command run yet"}
      </p>
    </div>
  );
}

export function CommandPreview() {
  const [isOpen, setIsOpen] = useState(false);
  const [lastCommand, setLastCommand] = useState("");

  function runCommand(command: string) {
    setLastCommand(command);
    setIsOpen(false);
  }

  return (
    <Fragment>
      <PaletteLauncher lastCommand={lastCommand} onOpen={() => setIsOpen(true)} />
      <CommandDialog onOpenChange={setIsOpen} open={isOpen}>
        <CommandDialogPopup>
          <DialogTitle className="sr-only">Commands</DialogTitle>
          <Command items={commands}>
            <CommandInput aria-label="Search commands" placeholder="Search commands…" />
            <CommandPanel>
              <CommandEmpty>No commands match.</CommandEmpty>
              <CommandList>
                {(command: string) => (
                  <CommandItem key={command} onClick={() => runCommand(command)} value={command}>
                    {command}
                    <CommandShortcut>{shortcuts[command]}</CommandShortcut>
                  </CommandItem>
                )}
              </CommandList>
            </CommandPanel>
            <CommandCount />
          </Command>
        </CommandDialogPopup>
      </CommandDialog>
    </Fragment>
  );
}
