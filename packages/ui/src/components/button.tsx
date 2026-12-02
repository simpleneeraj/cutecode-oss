"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { Fragment } from "react";
import type * as React from "react";

import { cn } from "../lib/cn";
import { Spinner } from "./spinner";
import { stateClassNames } from "./state-classes";

const buttonTones = {
  filled:
    "bg-primary text-primary-foreground not-disabled:inset-shadow-depth hover:bg-primary/90 data-pressed:bg-primary/90 *:data-[slot=button-loading-indicator]:text-primary-foreground",
  gray: "bg-secondary text-secondary-foreground hover:bg-secondary/80 data-pressed:bg-secondary/80 *:data-[slot=button-loading-indicator]:text-secondary-foreground",
  tinted:
    "bg-brand-soft text-brand-ink hover:bg-brand-soft-hover data-pressed:bg-brand-soft-hover *:data-[slot=button-loading-indicator]:text-brand-ink",
  plain: "text-brand-ink hover:bg-muted data-pressed:bg-muted *:data-[slot=button-loading-indicator]:text-brand-ink",
  glass: "glass text-foreground shadow-glass *:data-[slot=button-loading-indicator]:text-foreground",
  destructive:
    "bg-destructive-soft text-destructive-foreground not-disabled:inset-shadow-depth hover:bg-destructive-soft-hover data-pressed:bg-destructive-soft-hover *:data-[slot=button-loading-indicator]:text-destructive-foreground",
};

const buttonVariants = cva(
  `hit-area relative inline-flex shrink-0 press items-center justify-center gap-2 rounded-control text-density-body font-medium whitespace-nowrap outline-none focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-64 aria-disabled:pointer-events-none aria-disabled:opacity-64 ${stateClassNames.loading} [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4`,
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "h-control-medium px-control-inset-medium",
        icon: "size-control-medium",
        "icon-lg": "size-control-large",
        "icon-sm": "size-control-small",
        "icon-xl": "size-11 sm:size-10 [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4.5",
        "icon-xs":
          "size-7 rounded-chip sm:size-6 [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-control-large px-control-inset-large",
        sm: "h-control-small gap-1.5 px-control-inset-small",
        xl: "h-11 px-4 text-lg sm:h-10 sm:text-base [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4.5",
        xs: "h-7 gap-1 rounded-chip px-2 text-sm sm:h-6 sm:text-xs [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5",
      },
      variant: {
        default: buttonTones.filled,
        filled: buttonTones.filled,
        secondary: buttonTones.gray,
        gray: buttonTones.gray,
        outline:
          "edge bg-card text-foreground shadow-rest not-disabled:inset-shadow-depth hover:bg-accent data-pressed:bg-accent *:data-[slot=button-loading-indicator]:text-foreground",
        tinted: buttonTones.tinted,
        plain: buttonTones.plain,
        ghost:
          "text-foreground hover:bg-muted data-pressed:bg-muted *:data-[slot=button-loading-indicator]:text-foreground",
        link: "text-brand-ink underline-offset-4 hover:underline data-pressed:underline *:data-[slot=button-loading-indicator]:text-brand-ink",
        glass: buttonTones.glass,
        destructive: buttonTones.destructive,
        "destructive-outline":
          "text-destructive-foreground hover:bg-destructive-soft data-pressed:bg-destructive-soft *:data-[slot=button-loading-indicator]:text-destructive-foreground",
      },
    },
  },
);

type ButtonProps = useRender.ComponentProps<"button"> & {
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  loading?: boolean;
};

function Button({ className, variant, size, render, children, loading = false, disabled, ...props }: ButtonProps) {
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] = render ? undefined : "button";

  const defaultProps = {
    children: (
      <Fragment>
        {children}
        {loading && (
          <span
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            data-slot="button-loading-indicator"
          >
            <Spinner aria-hidden="true" />
          </span>
        )}
      </Fragment>
    ),
    className: cn(buttonVariants({ className, size, variant })),
    "aria-busy": loading || undefined,
    "aria-disabled": loading || undefined,
    "data-loading": loading ? "" : undefined,
    "data-slot": "button",
    disabled: render ? disabled : loading || disabled,
    type: typeValue,
  };

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(defaultProps, props),
    render,
  });
}

export { Button, buttonVariants };
