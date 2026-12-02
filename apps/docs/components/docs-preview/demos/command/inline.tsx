"use client";

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from "@cutecode/ui/components/command";

const languages = ["CSS", "Go", "HTML", "JavaScript", "Python", "Rust", "Swift", "TypeScript"];

export function CommandInline() {
  return (
    <div className="flex h-72 w-full max-w-80 flex-col overflow-hidden rounded-density-surface edge bg-popover shadow-rest">
      <Command items={languages}>
        <CommandInput aria-label="Search languages" placeholder="Search languages…" />
        <CommandPanel>
          <CommandEmpty>No languages match.</CommandEmpty>
          <CommandList>
            {(language: string) => (
              <CommandItem key={language} value={language}>
                {language}
              </CommandItem>
            )}
          </CommandList>
        </CommandPanel>
      </Command>
    </div>
  );
}
