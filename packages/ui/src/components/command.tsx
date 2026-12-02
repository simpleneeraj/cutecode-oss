"use client";

import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type * as React from "react";

import { cn } from "../lib/cn";
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteSeparator,
} from "./autocomplete";
import { Dialog, DialogCreateHandle, DialogPopup, DialogTrigger } from "./dialog";
import { Kbd } from "./kbd";

function CommandDialogPopup({ className, ...props }: React.ComponentProps<typeof DialogPopup>) {
  return (
    <DialogPopup
      bottomStickOnMobile={false}
      className={cn("max-h-105 max-w-xl", className)}
      showCloseButton={false}
      {...props}
    />
  );
}

function Command({
  autoHighlight = "always",
  keepHighlight = true,
  ...props
}: React.ComponentProps<typeof Autocomplete>) {
  return <Autocomplete autoHighlight={autoHighlight} inline keepHighlight={keepHighlight} open {...props} />;
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof AutocompleteInput>) {
  return (
    <div className="shrink-0 p-2" data-slot="command-input">
      <AutocompleteInput
        className={cn(
          "border-transparent! bg-transparent inset-ring-0 has-[input:focus-visible,textarea:focus-visible]:shadow-none",
          className,
        )}
        size="lg"
        startAddon={<MagnifierIcon />}
        {...props}
      />
    </div>
  );
}

function CommandPanel({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn("flex min-h-0 flex-1 flex-col border-t", className),
    "data-slot": "command-panel",
  };
  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

function CommandList({ className, ...props }: React.ComponentProps<typeof AutocompleteList>) {
  return (
    <AutocompleteList
      className={cn("not-empty:scroll-py-2 not-empty:p-2", className)}
      data-slot="command-list"
      {...props}
    />
  );
}

function CommandEmpty({ className, ...props }: React.ComponentProps<typeof AutocompleteEmpty>) {
  return <AutocompleteEmpty className={cn("not-empty:py-6", className)} data-slot="command-empty" {...props} />;
}

function CommandGroup(props: React.ComponentProps<typeof AutocompleteGroup>) {
  return <AutocompleteGroup data-slot="command-group" {...props} />;
}

function CommandGroupLabel(props: React.ComponentProps<typeof AutocompleteGroupLabel>) {
  return <AutocompleteGroupLabel data-slot="command-group-label" {...props} />;
}

function CommandItem({ className, ...props }: React.ComponentProps<typeof AutocompleteItem>) {
  return <AutocompleteItem className={cn("gap-2", className)} data-slot="command-item" {...props} />;
}

function CommandSeparator({ className, ...props }: React.ComponentProps<typeof AutocompleteSeparator>) {
  return <AutocompleteSeparator className={cn("my-2", className)} data-slot="command-separator" {...props} />;
}

function CommandShortcut({ className, ...props }: React.ComponentProps<typeof Kbd>) {
  return <Kbd className={cn("ms-auto", className)} data-slot="command-shortcut" {...props} />;
}

function CommandFooter({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      "flex shrink-0 items-center justify-between gap-2 border-t bg-muted/72 px-4 py-3 text-density-footnote text-muted-foreground",
      className,
    ),
    "data-slot": "command-footer",
  };
  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

export {
  Dialog as CommandDialog,
  DialogTrigger as CommandDialogTrigger,
  DialogCreateHandle as CommandCreateHandle,
  CommandDialogPopup,
  Command,
  CommandInput,
  CommandPanel,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  AutocompleteCollection as CommandCollection,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
  CommandFooter,
};
