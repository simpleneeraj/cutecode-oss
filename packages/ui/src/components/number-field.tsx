"use client";

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { AddIcon } from "@solar-icons/react/linear/add";
import { MinusIcon } from "@solar-icons/react/linear/minus";

import { cn } from "../lib/cn";
import { stateClassNames } from "./state-classes";

type NumberFieldProps = NumberFieldPrimitive.Root.Props & {
  size?: "sm" | "default" | "lg";
};

const stepperClassName =
  "hit-area relative flex aspect-square h-full shrink-0 items-center justify-center rounded-density-control-inner text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:shadow-focus data-disabled:pointer-events-none data-disabled:opacity-64 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4";

function NumberField({ className, size = "default", ...props }: NumberFieldProps) {
  return (
    <NumberFieldPrimitive.Root
      className={cn("flex w-full flex-col items-start gap-2", className)}
      data-size={size}
      data-slot="number-field"
      {...props}
    />
  );
}

function NumberFieldGroup({ className, ...props }: NumberFieldPrimitive.Group.Props) {
  return (
    <NumberFieldPrimitive.Group
      className={cn(
        "relative flex h-control-medium w-full items-center rounded-density-field edge bg-card p-0.5 text-density-body text-foreground inset-ring inset-ring-input transition-shadow in-data-[size=lg]:h-9.5 in-data-[size=sm]:h-7.5 has-focus-visible:shadow-focus sm:in-data-[size=lg]:h-8.5 sm:in-data-[size=sm]:h-6.5",
        stateClassNames.invalidWithin,
        stateClassNames.disabledWithin,
        className,
      )}
      data-slot="number-field-group"
      {...props}
    />
  );
}

function NumberFieldDecrement({ className, ...props }: NumberFieldPrimitive.Decrement.Props) {
  return (
    <NumberFieldPrimitive.Decrement
      className={cn(stepperClassName, className)}
      data-slot="number-field-decrement"
      {...props}
    >
      <MinusIcon aria-hidden="true" />
    </NumberFieldPrimitive.Decrement>
  );
}

function NumberFieldIncrement({ className, ...props }: NumberFieldPrimitive.Increment.Props) {
  return (
    <NumberFieldPrimitive.Increment
      className={cn(stepperClassName, className)}
      data-slot="number-field-increment"
      {...props}
    >
      <AddIcon aria-hidden="true" />
    </NumberFieldPrimitive.Increment>
  );
}

function NumberFieldInput({ className, ...props }: NumberFieldPrimitive.Input.Props) {
  return (
    <NumberFieldPrimitive.Input
      className={cn(
        "h-full w-full min-w-0 grow bg-transparent px-control-inset-small text-center text-foreground tabular-nums outline-none",
        className,
      )}
      data-slot="number-field-input"
      {...props}
    />
  );
}

export {
  NumberField,
  NumberFieldGroup,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldPrimitive,
};
