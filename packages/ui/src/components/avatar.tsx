"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn";

function Avatar({ className, ...props }: AvatarPrimitive.Root.Props) {
  return (
    <AvatarPrimitive.Root
      className={cn(
        "relative isolate inline-flex size-avatar shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary align-middle text-avatar leading-none font-medium text-foreground select-none",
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
      className={cn(
        "absolute inset-0 z-10 size-full rounded-inherit object-cover data-error:invisible data-loading:invisible",
        className,
      )}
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

enum AvatarGroupTopmost {
  First = "first",
  Last = "last",
}

type AvatarGroupProps = useRender.ComponentProps<"div"> & {
  topmost?: AvatarGroupTopmost;
};

function AvatarGroup({ className, render, topmost = AvatarGroupTopmost.First, ...props }: AvatarGroupProps) {
  const defaultProps = {
    className: cn("flex w-fit items-center avatar-group-overlap", className),
    "data-slot": "avatar-group",
    "data-topmost": topmost,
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
        "inline-flex size-avatar shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted align-middle text-avatar leading-none font-medium text-muted-foreground tabular-nums select-none",
        className,
      )}
      data-slot="avatar-group-count"
      {...props}
    >
      <AvatarFallback className="bg-transparent">{children}</AvatarFallback>
    </AvatarPrimitive.Root>
  );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarGroupTopmost, AvatarPrimitive };
