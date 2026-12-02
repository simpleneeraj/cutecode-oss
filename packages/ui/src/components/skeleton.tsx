import type * as React from "react";
import { cn } from "../lib/cn";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-chip bg-muted", className)} data-slot="skeleton" {...props} />;
}

export { Skeleton };
