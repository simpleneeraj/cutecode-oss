import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Command, CommandEmpty, CommandInput, CommandItem, CommandList, CommandPanel } from "./command";
import { slotsIn } from "./markup.test.helpers";

const commands = ["New snippet", "Open settings", "Share link"];

function renderCommand(query: string) {
  return renderToStaticMarkup(
    <Command defaultValue={query} items={commands}>
      <CommandInput aria-label="Search commands" />
      <CommandPanel>
        <CommandEmpty>No commands found.</CommandEmpty>
        <CommandList>
          {(command: string) => (
            <CommandItem key={command} value={command}>
              {command}
            </CommandItem>
          )}
        </CommandList>
      </CommandPanel>
    </Command>,
  );
}

describe("Command", () => {
  it("renders every command when the query is empty", () => {
    const markup = renderCommand("");
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining(["command-input", "command-panel", "command-list", "command-item"]),
    );
    commands.forEach((command) => expect(markup).toContain(command));
  });

  it("filters the list to commands that match the query", () => {
    const markup = renderCommand("sett");
    expect(markup).toContain("Open settings");
    expect(markup).not.toContain("New snippet");
    expect(markup).not.toContain("Share link");
  });

  it("shows the empty text when nothing matches", () => {
    const markup = renderCommand("zzz");
    expect(markup).toContain("No commands found.");
    expect(markup).not.toContain('data-slot="command-item"');
  });
});
