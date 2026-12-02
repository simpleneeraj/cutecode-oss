"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { ArrowUpIcon } from "@solar-icons/react/linear/arrow-up";
import type * as React from "react";

import { cn } from "../lib/cn";
import {
  type ComposerEditorOptions,
  ComposerContext,
  type ComposerItemValue,
  type ComposerMentions,
  readComposerOptionId,
  useComposerContext,
  useComposerEditor,
} from "../lib/composer-editor";
import { Button } from "./button";
import { popupClassNames } from "./popup-classes";
import { stateClassNames } from "./state-classes";

type ComposerProps = Omit<React.ComponentProps<"form">, "onSubmit" | "defaultValue" | "ref"> & ComposerEditorOptions;

function Composer({ defaultValue, onSubmit, mentions, disabled, className, ...props }: ComposerProps) {
  const editor = useComposerEditor({ defaultValue, onSubmit, mentions, disabled });
  const { setRoot } = editor;

  function onFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    editor.submit();
  }

  return (
    <ComposerContext value={editor}>
      <form
        className={cn(
          "flex w-full min-w-0 flex-col gap-1 rounded-density-field edge bg-card p-1.5 text-foreground inset-ring inset-ring-input transition-shadow has-[[data-slot=composer-input]:focus-visible]:shadow-focus",
          stateClassNames.disabled,
          className,
        )}
        data-disabled={disabled ? "" : undefined}
        data-slot="composer"
        onSubmit={onFormSubmit}
        ref={setRoot}
        {...props}
      />
    </ComposerContext>
  );
}

type ComposerInputProps = Omit<React.ComponentProps<"textarea">, "value" | "defaultValue" | "ref">;

function ComposerInput({ className, ...props }: ComposerInputProps) {
  const { inputProps, setInput } = useComposerContext();

  return (
    <textarea
      className={cn(
        "field-sizing-content max-h-40 min-h-10 w-full resize-none bg-transparent px-2 py-1.5 text-base outline-none placeholder:text-muted-foreground/72 sm:text-density-body",
        className,
      )}
      data-slot="composer-input"
      ref={setInput}
      rows={1}
      {...mergeProps<"textarea">(inputProps, props)}
    />
  );
}

type ComposerPopupProps = {
  children: React.ReactNode;
  className?: string;
  portalProps?: PopoverPrimitive.Portal.Props;
};

function ComposerPopup({ children, className, portalProps }: ComposerPopupProps) {
  const editor = useComposerContext();

  function onOpenChange(open: boolean, details: PopoverPrimitive.Root.ChangeEventDetails) {
    const target = details.event.target;
    const isInsideComposer = target instanceof Node && Boolean(editor.root?.contains(target));
    if (!open && !isInsideComposer) {
      editor.dismiss();
    }
  }

  return (
    <PopoverPrimitive.Root onOpenChange={onOpenChange} open={editor.isSuggesting}>
      <PopoverPrimitive.Portal {...portalProps}>
        <PopoverPrimitive.Positioner
          align="start"
          anchor={editor.root}
          className="z-50 w-(--anchor-width)"
          data-slot="composer-positioner"
          side="top"
          sideOffset={6}
        >
          <PopoverPrimitive.Popup
            className={cn(
              popupClassNames.glass,
              "max-h-64 w-full origin-(--transform-origin) overflow-y-auto p-1 transition-popup outline-none data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none",
              className,
            )}
            data-slot="composer-popup"
            finalFocus={false}
            initialFocus={false}
          >
            {children}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

type ComposerListProps = {
  children: (item: ComposerItemValue) => React.ReactNode;
  label?: string;
  className?: string;
};

function ComposerList({ children, label = "Suggestions", className }: ComposerListProps) {
  const editor = useComposerContext();

  return (
    <div
      aria-label={label}
      className={cn("flex flex-col gap-0.5", className)}
      data-slot="composer-list"
      id={editor.listId}
      role="listbox"
    >
      {editor.matches.map(children)}
    </div>
  );
}

type ComposerItemProps = React.ComponentProps<"div"> & {
  value: ComposerItemValue;
};

function ComposerItem({ value, className, children, ...props }: ComposerItemProps) {
  const editor = useComposerContext();
  const isHighlighted = editor.highlighted?.id === value.id;

  return (
    <div
      aria-selected={isHighlighted}
      className={cn(
        "flex min-h-control-medium cursor-default items-center gap-2 rounded-density-control-inner px-2 text-density-body outline-none select-none data-highlighted:bg-muted",
        className,
      )}
      data-highlighted={isHighlighted ? "" : undefined}
      data-slot="composer-item"
      id={readComposerOptionId(editor.listId, value)}
      onClick={() => editor.pick(value)}
      onMouseDown={(event) => event.preventDefault()}
      role="option"
      {...props}
    >
      {children ?? value.label}
    </div>
  );
}

function ComposerActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center justify-between gap-2", className)}
      data-slot="composer-actions"
      {...props}
    />
  );
}

type ComposerSubmitProps = Omit<React.ComponentProps<typeof Button>, "type" | "render">;

function ComposerSubmit({ children, className, "aria-label": label = "Send", ...props }: ComposerSubmitProps) {
  const editor = useComposerContext();

  return (
    <Button
      aria-label={label}
      className={cn("ms-auto rounded-full", className)}
      data-slot="composer-submit"
      disabled={!editor.canSubmit}
      size="icon-sm"
      type="submit"
      {...props}
    >
      {children ?? <ArrowUpIcon aria-hidden="true" />}
    </Button>
  );
}

export {
  Composer,
  ComposerInput,
  ComposerPopup,
  ComposerList,
  ComposerItem,
  ComposerActions,
  ComposerSubmit,
  type ComposerItemValue,
  type ComposerMentions,
  type ComposerProps,
};
