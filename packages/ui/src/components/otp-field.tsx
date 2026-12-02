"use client";

import { cn } from "../lib/cn";
import type * as React from "react";
import { Separator } from "./separator";
import { stateClassNames } from "./state-classes";
import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";

export function OTPField({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof OTPFieldPrimitive.Root> & {
  size?: "default" | "lg";
}): React.ReactElement {
  return (
    <OTPFieldPrimitive.Root
      className={cn("flex items-center gap-2", stateClassNames.disabledWithin, className)}
      data-size={size}
      data-slot="otp-field"
      {...props}
    />
  );
}

export function OTPFieldInput({
  className,
  ...props
}: React.ComponentProps<typeof OTPFieldPrimitive.Input>): React.ReactElement {
  return (
    <OTPFieldPrimitive.Input
      className={cn(
        "relative size-control-medium min-w-0 rounded-density-field edge bg-card text-center text-density-body text-foreground inset-ring inset-ring-input transition-shadow outline-none focus-visible:z-10 focus-visible:shadow-focus in-[[data-slot=otp-field][data-size=lg]]:size-control-large in-[[data-slot=otp-field][data-size=lg]]:text-lg sm:in-[[data-slot=otp-field][data-size=lg]]:text-base",
        stateClassNames.invalid,
        className,
      )}
      data-slot="otp-field-input"
      spellCheck={false}
      {...props}
    />
  );
}

export function OTPFieldSeparator({ className, ...props }: React.ComponentProps<typeof Separator>): React.ReactElement {
  return (
    <OTPFieldPrimitive.Separator
      render={
        <Separator
          className={cn(
            "rounded-full bg-input data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-3",
            className,
          )}
          orientation="horizontal"
          {...props}
        />
      }
    />
  );
}

export { OTPFieldPrimitive };
