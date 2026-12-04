"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type * as React from "react";

import { cn } from "../lib/cn";

enum TableVariant {
  Default = "default",
  Card = "card",
}

const tableContainerClassNames: Record<TableVariant, string> = {
  [TableVariant.Default]: "",
  [TableVariant.Card]:
    "not-in-data-[slot=frame]:rounded-density-surface not-in-data-[slot=frame]:edge not-in-data-[slot=frame]:bg-card not-in-data-[slot=frame]:shadow-rest not-in-data-[slot=frame]:squircle",
};

type TableProps = React.ComponentProps<"table"> & {
  variant?: TableVariant;
  render?: useRender.ComponentProps<"div">["render"];
};

function Table({ className, variant = TableVariant.Default, render, ...props }: TableProps) {
  const defaultProps = {
    children: (
      <table
        className={cn(
          "w-full caption-bottom text-density-subheadline in-data-[slot=frame]:border-separate in-data-[slot=frame]:border-spacing-0",
          className,
        )}
        data-slot="table"
        {...props}
      />
    ),
    className: cn("relative w-full overflow-x-auto", tableContainerClassNames[variant]),
    "data-slot": "table-container",
    "data-variant": variant,
  };

  return useRender({
    defaultTagName: "div",
    props: defaultProps,
    render,
  });
}

function TableHeader({ className, render, ...props }: useRender.ComponentProps<"thead">) {
  const defaultProps = {
    className: cn(
      "[&_tr]:border-b in-data-[slot=frame]:*:[tr]:border-none in-data-[slot=frame]:*:[tr]:hover:bg-transparent",
      className,
    ),
    "data-slot": "table-header",
  };

  return useRender({
    defaultTagName: "thead",
    props: mergeProps<"thead">(defaultProps, props),
    render,
  });
}

function TableBody({ className, render, ...props }: useRender.ComponentProps<"tbody">) {
  const defaultProps = {
    className: cn(
      "relative in-data-[slot=frame]:rounded-density-surface in-data-[slot=frame]:shadow-rest [&_tr:last-child]:border-0 in-data-[slot=frame]:*:[tr]:border-0 in-data-[slot=frame]:*:[tr]:*:[td]:border-b in-data-[slot=frame]:*:[tr]:*:[td]:bg-card in-data-[slot=frame]:*:[tr]:first:*:[td]:first:rounded-ss-surface in-data-[slot=frame]:*:[tr]:last:*:[td]:last:rounded-ee-surface in-data-[slot=frame]:*:[tr]:first:*:[td]:last:rounded-se-surface in-data-[slot=frame]:*:[tr]:last:*:[td]:first:rounded-es-surface in-data-[slot=frame]:*:[tr]:hover:*:[td]:bg-transparent in-data-[slot=frame]:*:[tr]:data-[state=selected]:*:[td]:bg-brand-soft",
      className,
    ),
    "data-slot": "table-body",
  };

  return useRender({
    defaultTagName: "tbody",
    props: mergeProps<"tbody">(defaultProps, props),
    render,
  });
}

function TableFooter({ className, render, ...props }: useRender.ComponentProps<"tfoot">) {
  const defaultProps = {
    className: cn(
      "border-t bg-muted font-medium in-data-[slot=frame]:border-none in-data-[slot=frame]:bg-transparent in-data-[slot=frame]:*:[tr]:hover:bg-transparent [&>tr]:last:border-b-0",
      className,
    ),
    "data-slot": "table-footer",
  };

  return useRender({
    defaultTagName: "tfoot",
    props: mergeProps<"tfoot">(defaultProps, props),
    render,
  });
}

function TableRow({ className, render, ...props }: useRender.ComponentProps<"tr">) {
  const defaultProps = {
    className: cn(
      "relative border-b transition-colors hover:bg-foreground/4 in-data-[slot=frame]:hover:bg-transparent data-[state=selected]:bg-brand-soft in-data-[slot=frame]:data-[state=selected]:bg-transparent",
      className,
    ),
    "data-slot": "table-row",
  };

  return useRender({
    defaultTagName: "tr",
    props: mergeProps<"tr">(defaultProps, props),
    render,
  });
}

function TableHead({ className, render, ...props }: useRender.ComponentProps<"th">) {
  const defaultProps = {
    className: cn(
      "h-10 px-2.5 text-start align-middle leading-none font-medium whitespace-nowrap text-muted-foreground has-[[role=checkbox]]:w-px first:has-[[role=checkbox]]:pe-0 last:has-[[role=checkbox]]:ps-0",
      className,
    ),
    "data-slot": "table-head",
  };

  return useRender({
    defaultTagName: "th",
    props: mergeProps<"th">(defaultProps, props),
    render,
  });
}

function TableCell({ className, render, ...props }: useRender.ComponentProps<"td">) {
  const defaultProps = {
    className: cn(
      "p-2.5 align-middle leading-none whitespace-nowrap in-data-[slot=table-footer]:py-3.5 has-[[role=checkbox]]:w-px first:has-[[role=checkbox]]:pe-0 last:has-[[role=checkbox]]:ps-0",
      className,
    ),
    "data-slot": "table-cell",
  };

  return useRender({
    defaultTagName: "td",
    props: mergeProps<"td">(defaultProps, props),
    render,
  });
}

function TableCaption({ className, render, ...props }: useRender.ComponentProps<"caption">) {
  const defaultProps = {
    className: cn("mt-4 text-density-subheadline text-muted-foreground in-data-[slot=frame]:my-4", className),
    "data-slot": "table-caption",
  };

  return useRender({
    defaultTagName: "caption",
    props: mergeProps<"caption">(defaultProps, props),
    render,
  });
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  TableVariant,
  type TableProps,
};
