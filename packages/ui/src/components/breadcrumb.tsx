"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { MenuDotsIcon } from "@solar-icons/react/linear/menu-dots";
import type * as React from "react";

import { cn } from "../lib/cn";

function Breadcrumb({ render, ...props }: useRender.ComponentProps<"nav">) {
  const defaultProps = {
    "aria-label": "Breadcrumb",
    "data-slot": "breadcrumb",
  };

  return useRender({
    defaultTagName: "nav",
    props: mergeProps<"nav">(defaultProps, props),
    render,
  });
}

function BreadcrumbList({ className, render, ...props }: useRender.ComponentProps<"ol">) {
  const defaultProps = {
    className: cn(
      "flex flex-wrap items-center gap-1.5 text-density-subheadline wrap-break-word text-muted-foreground sm:gap-2.5",
      className,
    ),
    "data-slot": "breadcrumb-list",
  };

  return useRender({
    defaultTagName: "ol",
    props: mergeProps<"ol">(defaultProps, props),
    render,
  });
}

function BreadcrumbItem({ className, render, ...props }: useRender.ComponentProps<"li">) {
  const defaultProps = {
    className: cn(
      "inline-flex items-center gap-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
      className,
    ),
    "data-slot": "breadcrumb-item",
  };

  return useRender({
    defaultTagName: "li",
    props: mergeProps<"li">(defaultProps, props),
    render,
  });
}

function BreadcrumbLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
  const defaultProps = {
    className: cn(
      "rounded-density-control-inner transition-colors outline-none hover:text-foreground focus-visible:shadow-focus",
      className,
    ),
    "data-slot": "breadcrumb-link",
  };

  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(defaultProps, props),
    render,
  });
}

function BreadcrumbPage({ className, render, ...props }: useRender.ComponentProps<"span">) {
  const defaultProps: useRender.ElementProps<"span"> & { "data-slot": string } = {
    "aria-current": "page",
    className: cn("font-medium text-foreground", className),
    "data-slot": "breadcrumb-page",
  };

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(defaultProps, props),
    render,
  });
}

function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      aria-hidden="true"
      className={cn(
        "text-muted-foreground opacity-80 rtl:[&_svg]:rotate-180 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="breadcrumb-separator"
      role="presentation"
      {...props}
    >
      {children ?? <AltArrowRightIcon aria-hidden="true" />}
    </li>
  );
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("flex items-center justify-center [&_svg:not([class*='size-'])]:size-4", className)}
      data-slot="breadcrumb-ellipsis"
      {...props}
    >
      <MenuDotsIcon aria-hidden="true" />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
