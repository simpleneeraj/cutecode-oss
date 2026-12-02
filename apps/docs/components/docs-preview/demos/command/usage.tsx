"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Command,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from "@cutecode/ui/components/command";
import { DialogTitle } from "@cutecode/ui/components/dialog";

const commands = ["New snippet", "Open settings", "Copy share link"];

export function CommandUsage() {
  return (
    <CommandDialog>
      <CommandDialogTrigger render={<Button variant="outline" />}>Search commands</CommandDialogTrigger>
      <CommandDialogPopup>
        <DialogTitle className="sr-only">Commands</DialogTitle>
        <Command items={commands}>
          <CommandInput aria-label="Search commands" placeholder="Search commands…" />
          <CommandPanel>
            <CommandEmpty>No commands match.</CommandEmpty>
            <CommandList>
              {(command: string) => (
                <CommandItem key={command} value={command}>
                  {command}
                </CommandItem>
              )}
            </CommandList>
          </CommandPanel>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  );
}
