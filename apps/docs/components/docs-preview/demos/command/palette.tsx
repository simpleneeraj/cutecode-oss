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
  CommandShortcut,
} from "@cutecode/ui/components/command";
import { DialogTitle } from "@cutecode/ui/components/dialog";
import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { CardIcon } from "@solar-icons/react/linear/card";
import { DocumentAddIcon } from "@solar-icons/react/linear/document-add";
import { LinkIcon } from "@solar-icons/react/linear/link";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { MoonIcon } from "@solar-icons/react/linear/moon";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { UserPlusIcon } from "@solar-icons/react/linear/user-plus";
import { Fragment, useCallback, useState, type ComponentType, type SVGProps } from "react";

import { commandPaletteStyles } from "./palette.style";

const styles = commandPaletteStyles();

type Action = {
  value: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  shortcut: string;
};

type Section = { label: string; items: Action[] };

const sections: Section[] = [
  {
    label: "Project",
    items: [
      { value: "new-page", label: "New page", icon: DocumentAddIcon, shortcut: "Cmd N" },
      { value: "invite", label: "Invite teammate", icon: UserPlusIcon, shortcut: "Cmd I" },
      { value: "copy-link", label: "Copy page link", icon: LinkIcon, shortcut: "Cmd L" },
    ],
  },
  {
    label: "Account",
    items: [
      { value: "billing", label: "Open billing", icon: CardIcon, shortcut: "Cmd B" },
      { value: "theme", label: "Switch to dark theme", icon: MoonIcon, shortcut: "Cmd D" },
      { value: "settings", label: "Open settings", icon: SettingsIcon, shortcut: "Cmd ," },
    ],
  },
];

function isOpenShortcut(event: KeyboardEvent) {
  const hasModifier = event.metaKey || event.ctrlKey;
  return hasModifier && event.key.toLowerCase() === "j";
}

function PaletteSection({ section, onRun }: { section: Section; onRun: (action: Action) => void }) {
  return (
    <Fragment>
      <CommandGroup items={section.items}>
        <CommandGroupLabel>{section.label}</CommandGroupLabel>
        <CommandCollection>
          {(action: Action) => (
            <CommandItem key={action.value} onClick={() => onRun(action)} value={action}>
              <action.icon aria-hidden="true" className={styles.icon()} />
              <span className={styles.label()}>{action.label}</span>
              <CommandShortcut>{action.shortcut}</CommandShortcut>
            </CommandItem>
          )}
        </CommandCollection>
      </CommandGroup>
      <CommandSeparator />
    </Fragment>
  );
}

function SearchTrigger({ onOpen }: { onOpen: () => void }) {
  return (
    <Button aria-keyshortcuts="Meta+J Control+J" className={styles.trigger()} onClick={onOpen} variant="outline">
      <MagnifierIcon aria-hidden="true" />
      <span className={styles.triggerLabel()}>Search or run a command</span>
      <KbdGroup aria-hidden="true">
        <Kbd>Cmd</Kbd>
        <Kbd>J</Kbd>
      </KbdGroup>
    </Button>
  );
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [lastAction, setLastAction] = useState("");

  const listenForShortcut = useCallback((node: HTMLDivElement | null) => {
    if (!node) {
      return;
    }
    function openOnShortcut(event: KeyboardEvent) {
      const isShortcut = isOpenShortcut(event);
      if (!isShortcut) {
        return;
      }
      event.preventDefault();
      setIsOpen((wasOpen) => !wasOpen);
    }
    window.addEventListener("keydown", openOnShortcut);
    return () => window.removeEventListener("keydown", openOnShortcut);
  }, []);

  function runAction(action: Action) {
    setLastAction(action.label);
    setIsOpen(false);
  }

  return (
    <div className={styles.launcher()} ref={listenForShortcut}>
      <SearchTrigger onOpen={() => setIsOpen(true)} />
      <p className={styles.status()}>{lastAction ? `Ran “${lastAction}”` : "Press Cmd or Ctrl J to open"}</p>
      <CommandDialog onOpenChange={setIsOpen} open={isOpen}>
        <CommandDialogPopup>
          <DialogTitle className="sr-only">Command palette</DialogTitle>
          <Command items={sections}>
            <CommandInput aria-label="Search commands" placeholder="Search or run a command…" />
            <CommandPanel>
              <CommandEmpty>No commands match.</CommandEmpty>
              <CommandList>
                {(section: Section) => <PaletteSection key={section.label} onRun={runAction} section={section} />}
              </CommandList>
            </CommandPanel>
            <CommandFooter>
              <span className={styles.hint()}>
                <KbdGroup>
                  <Kbd>Up</Kbd>
                  <Kbd>Down</Kbd>
                </KbdGroup>
                Move
              </span>
              <span className={styles.hint()}>
                <Kbd>Enter</Kbd>
                Run
              </span>
            </CommandFooter>
          </Command>
        </CommandDialogPopup>
      </CommandDialog>
    </div>
  );
}
