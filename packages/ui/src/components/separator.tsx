import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";

import { cn } from "../lib/cn";

type SeparatorProps = Omit<SeparatorPrimitive.Props, "className"> & { className?: string };

function Separator({ className, orientation = "horizontal", ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:not-[[class^='h-']]:not-[[class*='_h-']]:self-stretch",
        className,
      )}
      data-slot="separator"
      orientation={orientation}
      {...props}
    />
  );
}

export { Separator, SeparatorPrimitive };
