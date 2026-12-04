"use client";

import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/cn";
import { Spinner } from "./spinner";
import { stateClassNames } from "./state-classes";

const toolbarItemVariants = cva(
  `hit-area relative inline-flex shrink-0 press items-center justify-center gap-2 rounded-density-surface-inner text-density-body font-medium whitespace-nowrap text-foreground outline-none select-none hover:bg-muted focus-visible:shadow-focus data-pressed:bg-muted ${stateClassNames.disabled} ${stateClassNames.loading} [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4`,
  {
    defaultVariants: {
      size: "default",
    },
    variants: {
      size: {
        default: "h-control-medium min-w-control-medium px-2",
        lg: "h-control-large min-w-control-large px-2.5",
        sm: "h-control-small min-w-control-small px-1.5",
      },
    },
  },
);

const toolbarInputVariants = cva(
  `min-w-0 rounded-density-surface-inner bg-muted text-density-body text-foreground outline-none placeholder:text-muted-foreground/72 focus-visible:shadow-focus ${stateClassNames.disabled} ${stateClassNames.invalid}`,
  {
    defaultVariants: {
      size: "default",
    },
    variants: {
      size: {
        default: "h-control-medium px-control-inset-medium",
        lg: "h-control-large px-control-inset-large",
        sm: "h-control-small px-control-inset-small",
      },
    },
  },
);

const customLookClassName = "rounded-density-surface-inner";

type ToolbarItemSize = VariantProps<typeof toolbarItemVariants>;

function Toolbar({ className, ...props }: ToolbarPrimitive.Root.Props) {
  return (
    <ToolbarPrimitive.Root
      className={cn(
        "relative flex gap-2 rounded-density-surface edge glass p-1 text-foreground shadow-glass data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      data-slot="toolbar"
      {...props}
    />
  );
}

type ToolbarButtonProps = ToolbarPrimitive.Button.Props & ToolbarItemSize & { loading?: boolean };

function ToolbarButton({ className, size, render, loading = false, disabled, children, ...props }: ToolbarButtonProps) {
  const hasCustomLook = render !== undefined;
  return (
    <ToolbarPrimitive.Button
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(hasCustomLook ? customLookClassName : toolbarItemVariants({ size }), className)}
      data-loading={loading ? "" : undefined}
      data-slot="toolbar-button"
      disabled={loading || disabled}
      render={render}
      {...props}
    >
      {children}
      {loading && (
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-foreground"
          data-slot="button-loading-indicator"
        >
          <Spinner aria-hidden="true" />
        </span>
      )}
    </ToolbarPrimitive.Button>
  );
}

function ToolbarLink({ className, size, render, ...props }: ToolbarPrimitive.Link.Props & ToolbarItemSize) {
  const hasCustomLook = render !== undefined;
  return (
    <ToolbarPrimitive.Link
      className={cn(hasCustomLook ? customLookClassName : toolbarItemVariants({ size }), className)}
      data-slot="toolbar-link"
      render={render}
      {...props}
    />
  );
}

function ToolbarInput({
  className,
  size,
  render,
  ...props
}: Omit<ToolbarPrimitive.Input.Props, "size"> & VariantProps<typeof toolbarInputVariants>) {
  const hasCustomLook = render !== undefined;
  return (
    <ToolbarPrimitive.Input
      className={cn(hasCustomLook ? customLookClassName : toolbarInputVariants({ size }), className)}
      data-slot="toolbar-input"
      render={render}
      {...props}
    />
  );
}

function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return (
    <ToolbarPrimitive.Group
      className={cn(
        "flex items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      data-slot="toolbar-group"
      {...props}
    />
  );
}

function ToolbarSeparator({ className, ...props }: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:my-1.5 data-[orientation=vertical]:w-px data-[orientation=vertical]:not-[[class^='h-']]:not-[[class*='_h-']]:self-stretch",
        className,
      )}
      data-slot="toolbar-separator"
      {...props}
    />
  );
}

export {
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarButton,
  ToolbarLink,
  ToolbarInput,
  ToolbarPrimitive,
  toolbarItemVariants,
  toolbarInputVariants,
};
