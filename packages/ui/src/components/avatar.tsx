"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn";

function Avatar({ className, ...props }: AvatarPrimitive.Root.Props) {
  return (
    <AvatarPrimitive.Root
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary align-middle text-caption1 leading-none font-medium text-foreground select-none",
        className,
      )}
      data-slot="avatar"
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      className={cn("size-full rounded-inherit object-cover", className)}
      data-slot="avatar-image"
      {...props}
    />
  );
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      className={cn("flex size-full items-center justify-center rounded-inherit bg-secondary", className)}
      data-slot="avatar-fallback"
      {...props}
    />
  );
}

function AvatarGroup({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      "flex w-fit items-center *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-card *:not-first:-ms-2",
      className,
    ),
    "data-slot": "avatar-group",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function AvatarGroupCount({ children, className, ...props }: AvatarPrimitive.Root.Props) {
  return (
    <AvatarPrimitive.Root
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted align-middle text-caption1 leading-none font-medium text-muted-foreground tabular-nums ring-2 ring-card select-none",
        className,
      )}
      data-slot="avatar-group-count"
      {...props}
    >
      <AvatarFallback className="bg-transparent">{children}</AvatarFallback>
    </AvatarPrimitive.Root>
  );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarPrimitive };
