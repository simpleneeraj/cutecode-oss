"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/cn";
import { stateClassNames } from "./state-classes";

const switchVariants = cva(
  "hit-area relative inline-flex switch-track shrink-0 items-center rounded-full bg-muted p-px transition-colors duration-color ease-out outline-none focus-visible:shadow-focus-offset data-checked:bg-brand motion-reduce:transition-none",
  {
    defaultVariants: {
      size: "default",
    },
    variants: {
      size: {
        default: "thumb-size-5 sm:thumb-size-4",
        lg: "thumb-size-6 sm:thumb-size-5",
        sm: "thumb-size-4 sm:thumb-size-3.5",
      },
    },
  },
);

const switchThumbClassName =
  "pointer-events-none block switch-thumb origin-left rounded-full bg-on-fill shadow-thumb transition-[translate,scale,border-radius,transform-origin] duration-snappy ease-snappy in-[[role=switch]:active,[data-slot=label]:active,[data-slot=field-label]:active]:not-data-disabled:scale-x-110 in-[[role=switch]:active,[data-slot=label]:active,[data-slot=field-label]:active]:not-data-disabled:rounded-thumb data-checked:origin-right rtl:origin-right rtl:data-checked:origin-left motion-reduce:transition-none";

type SwitchProps = SwitchPrimitive.Root.Props & {
  size?: VariantProps<typeof switchVariants>["size"];
};

function Switch({ className, size, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      className={cn(switchVariants({ size }), stateClassNames.invalid, stateClassNames.disabled, className)}
      data-slot="switch"
      {...props}
    >
      <SwitchPrimitive.Thumb className={switchThumbClassName} data-slot="switch-thumb" />
    </SwitchPrimitive.Root>
  );
}

export { Switch, SwitchPrimitive, switchVariants };
