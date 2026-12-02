"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { AltArrowLeftIcon } from "@solar-icons/react/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { MenuDotsIcon } from "@solar-icons/react/linear/menu-dots";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "../lib/cn";
import { buttonVariants } from "./button";

function Pagination({ className, render, ...props }: useRender.ComponentProps<"nav">) {
  const defaultProps = {
    "aria-label": "Pagination",
    className: cn("mx-auto flex w-full justify-center", className),
    "data-slot": "pagination",
  };

  return useRender({
    defaultTagName: "nav",
    props: mergeProps<"nav">(defaultProps, props),
    render,
  });
}

function PaginationContent({ className, render, ...props }: useRender.ComponentProps<"ul">) {
  const defaultProps = {
    className: cn("flex flex-row items-center gap-1", className),
    "data-slot": "pagination-content",
  };

  return useRender({
    defaultTagName: "ul",
    props: mergeProps<"ul">(defaultProps, props),
    render,
  });
}

function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = useRender.ComponentProps<"a"> & {
  isActive?: boolean;
  size?: VariantProps<typeof buttonVariants>["size"];
};

function PaginationLink({ className, isActive = false, size = "icon", render, ...props }: PaginationLinkProps) {
  const defaultProps: useRender.ElementProps<"a"> & { "data-active"?: boolean; "data-slot": string } = {
    "aria-current": isActive ? "page" : undefined,
    className: cn(buttonVariants({ size, variant: isActive ? "outline" : "ghost" }), className),
    "data-active": isActive || undefined,
    "data-slot": "pagination-link",
  };

  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(defaultProps, props),
    render,
  });
}

function PaginationPrevious({ children = "Previous", className, ...props }: Omit<PaginationLinkProps, "size">) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn("max-sm:aspect-square max-sm:px-0", className)}
      size="default"
      {...props}
    >
      <AltArrowLeftIcon aria-hidden="true" className="sm:-ms-1 rtl:rotate-180" />
      <span className="max-sm:hidden">{children}</span>
    </PaginationLink>
  );
}

function PaginationNext({ children = "Next", className, ...props }: Omit<PaginationLinkProps, "size">) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      className={cn("max-sm:aspect-square max-sm:px-0", className)}
      size="default"
      {...props}
    >
      <span className="max-sm:hidden">{children}</span>
      <AltArrowRightIcon aria-hidden="true" className="sm:-me-1 rtl:rotate-180" />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex min-w-7 justify-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="pagination-ellipsis"
      {...props}
    >
      <MenuDotsIcon aria-hidden="true" />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};
export type { PaginationLinkProps };
