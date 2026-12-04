"use client";

import type { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../lib/cn";
import { SegmentSize, segmentSizeClassNames } from "./segment-sizes";
import { SegmentThumb } from "./segment-thumb";
import { Separator } from "./separator";
import { Toggle as ToggleComponent, type toggleVariants } from "./toggle";

enum ToggleGroupVariant {
  Default = "default",
  Outline = "outline",
}

type ToggleGroupVariantValue = `${ToggleGroupVariant}`;

type ToggleSize = VariantProps<typeof toggleVariants>["size"];

type ToggleGroupContextValue = {
  size?: ToggleSize;
  variant?: ToggleGroupVariantValue;
  thumbId?: string;
};

type ToggleGroupOrientation = NonNullable<ToggleGroupPrimitive.Props["orientation"]>;

const ToggleGroupContext = React.createContext<ToggleGroupContextValue>({
  size: "default",
  variant: ToggleGroupVariant.Default,
});

const toggleGroupVariantClassNames = {
  [ToggleGroupVariant.Default]: "gap-0.5 rounded-density-control edge bg-secondary p-0.5",
  [ToggleGroupVariant.Outline]: "rounded-density-control edge bg-card shadow-rest *:focus-visible:z-1 *:border-border",
};

const outlineJoinClassNames: Record<ToggleGroupOrientation, string> = {
  horizontal:
    "*:not-first:rounded-s-none *:not-last:rounded-e-none *:pointer-coarse:after:min-w-auto *:[[data-slot=toggle]+[data-slot=toggle]]:border-s *:data-[slot=separator]:m-0",
  vertical:
    "items-stretch *:not-first:rounded-t-none *:not-last:rounded-b-none *:pointer-coarse:after:min-h-auto *:[[data-slot=toggle]+[data-slot=toggle]]:border-t *:data-[slot=separator]:m-0",
};

const outlineItemClassName =
  "in-data-[slot=toggle-group]:rounded-density-control in-data-[slot=toggle-group]:hover:bg-muted in-data-[slot=toggle-group]:data-pressed:bg-accent";

function ToggleGroup({
  className,
  variant = ToggleGroupVariant.Default,
  size = "default",
  orientation = "horizontal",
  ...props
}: ToggleGroupPrimitive.Props & { size?: ToggleSize; variant?: ToggleGroupVariantValue }) {
  const groupId = React.useId();
  const thumbId = props.multiple ? undefined : `${groupId}-thumb`;
  const isOutline = variant === ToggleGroupVariant.Outline;

  return (
    <ToggleGroupPrimitive
      className={cn(
        "isolate flex w-fit items-center",
        toggleGroupVariantClassNames[variant],
        orientation === "vertical" && "flex-col",
        isOutline && outlineJoinClassNames[orientation],
        className,
      )}
      data-size={size}
      data-slot="toggle-group"
      data-variant={variant}
      orientation={orientation}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ size, variant, thumbId }}>{props.children}</ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

function Toggle({
  className,
  children,
  variant,
  size,
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext);

  const resolvedVariant = context.variant || variant;
  const resolvedSize = context.size || size || SegmentSize.Default;
  const isOutline = resolvedVariant === ToggleGroupVariant.Outline;
  const itemClassName = isOutline ? outlineItemClassName : segmentSizeClassNames[resolvedSize];

  return (
    <ToggleComponent
      className={cn(itemClassName, className)}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      render={(buttonProps, state) => (
        <button {...buttonProps} type="button">
          {state.pressed && !isOutline ? <SegmentThumb thumbId={context.thumbId} /> : null}
          {buttonProps.children}
        </button>
      )}
      size={resolvedSize}
      variant={resolvedVariant}
      {...props}
    >
      {children}
    </ToggleComponent>
  );
}

function ToggleGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: {
  className?: string;
} & React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      className={cn("pointer-events-none mx-0.5 my-2 bg-border", className)}
      orientation={orientation}
      {...props}
    />
  );
}

export {
  ToggleGroup,
  Toggle,
  Toggle as ToggleGroupItem,
  ToggleGroupSeparator,
  ToggleGroupVariant,
  ToggleGroupPrimitive,
};
