"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { cn } from "../lib/cn";
import { stateClassNames } from "./state-classes";

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive className={cn("flex flex-col gap-3", className)} data-slot="radio-group" {...props} />;
}

function Radio({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      className={cn(
        "hit-area relative inline-flex size-4.5 shrink-0 items-center justify-center rounded-full bg-card inset-ring inset-ring-input transition-colors outline-none focus-visible:shadow-focus-offset data-checked:bg-brand data-checked:inset-ring-0 sm:size-4",
        stateClassNames.invalid,
        stateClassNames.disabled,
        className,
      )}
      data-slot="radio"
      {...props}
    >
      <RadioPrimitive.Indicator
        className="absolute inset-0 flex items-center justify-center rounded-full before:size-2 before:rounded-full before:bg-on-fill data-unchecked:hidden sm:before:size-1.5"
        data-slot="radio-indicator"
      />
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, Radio, Radio as RadioGroupItem, RadioGroupPrimitive, RadioPrimitive };
