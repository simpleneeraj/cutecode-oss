"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "../lib/cn";
import { Button } from "./button";
import { Input, type InputProps } from "./input";
import { stateClassNames } from "./state-classes";
import { Textarea, type TextareaProps } from "./textarea";

const inputGroupAddonVariants = cva(
  "flex cursor-text items-center gap-2 text-muted-foreground select-none [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  {
    defaultVariants: {
      align: "inline-start",
    },
    variants: {
      align: {
        "inline-start": "order-first ps-control-inset-medium has-[>button]:ps-0.5",
        "inline-end": "order-last pe-control-inset-medium has-[>button]:pe-0.5",
        "block-start": "order-first w-full justify-start px-control-inset-medium pt-2",
        "block-end": "order-last w-full justify-start px-control-inset-medium pb-2",
      },
    },
  },
);

const interactiveSelector = "button, a, input, select, textarea, [role='button'], [role='combobox'], [role='listbox']";

function focusGroupControl(event: React.MouseEvent<HTMLDivElement>) {
  const target = event.target;
  const isOwnText =
    target instanceof Element && event.currentTarget.contains(target) && !target.closest(interactiveSelector);
  if (!isOwnText) {
    return;
  }
  event.preventDefault();
  event.currentTarget.parentElement?.querySelector<HTMLElement>("input, textarea")?.focus();
}

function InputGroup({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      "relative flex w-full min-w-0 items-center rounded-density-field edge bg-card text-density-body text-foreground inset-ring inset-ring-input transition-shadow has-autofill:bg-foreground/4 has-data-[align=block-end]:flex-col has-data-[align=block-start]:flex-col has-[input:disabled,textarea:disabled]:pointer-events-none has-[input:disabled,textarea:disabled]:opacity-64 has-[input:disabled,textarea:disabled]:*:data-[slot=input-group-addon]:*:opacity-100 has-[input:focus-visible,textarea:focus-visible]:shadow-focus has-[input[type=search]]:rounded-control has-[input[type=search]]:bg-muted has-[input[type=search]]:inset-ring-0 has-data-[align=inline-end]:[&_input]:pe-2 has-data-[align=inline-start]:[&_input]:ps-2",
      stateClassNames.invalidWithin,
      className,
    ),
    "data-slot": "input-group",
    role: "group",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function InputGroupAddon({
  className,
  align = "inline-start",
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  const defaultProps = {
    className: cn(inputGroupAddonVariants({ align }), className),
    "data-align": align ?? undefined,
    "data-slot": "input-group-addon",
    onMouseDown: focusGroupControl,
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function InputGroupText({ className, render, ...props }: useRender.ComponentProps<"span">) {
  const defaultProps = {
    className: cn("flex items-center gap-2 truncate text-muted-foreground", className),
    "data-slot": "input-group-text",
  };

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(defaultProps, props),
    render,
  });
}

function InputGroupButton({
  className,
  size = "icon-sm",
  variant = "ghost",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      className={cn("rounded-density-control-inner text-muted-foreground hover:text-foreground", className)}
      data-slot="input-group-button"
      size={size}
      variant={variant}
      {...props}
    />
  );
}

function InputGroupInput({ className, ...props }: InputProps) {
  return <Input className={cn("contents", className)} unstyled {...props} />;
}

function InputGroupTextarea({ className, ...props }: TextareaProps) {
  return <Textarea className={cn("contents", className)} unstyled {...props} />;
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
  inputGroupAddonVariants,
};
