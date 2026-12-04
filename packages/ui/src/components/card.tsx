"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn";
import { frameClassNames } from "./frame-classes";

function useCardPart(
  slot: string,
  baseClassName: string,
  { className: extraClassName, render, ...props }: useRender.ComponentProps<"div">,
) {
  const className = cn(baseClassName, extraClassName);
  const defaultProps = { className, "data-slot": slot };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function Card(props: useRender.ComponentProps<"div">) {
  return useCardPart(
    "card",
    cn(frameClassNames.panel, frameClassNames.fullBleedTable, "flex flex-col rounded-density-surface"),
    props,
  );
}

function CardFrame(props: useRender.ComponentProps<"div">) {
  return useCardPart(
    "card-frame",
    cn(
      frameClassNames.tray,
      frameClassNames.fullBleedTable,
      "overflow-clip rounded-density-surface *:data-[slot=card]:rounded-none *:data-[slot=card]:shadow-none *:data-[slot=card]:inset-ring *:data-[slot=card]:inset-ring-border *:not-first:data-[slot=card]:rounded-t-density-control *:not-last:data-[slot=card]:rounded-b-density-control",
    ),
    props,
  );
}

function CardFrameHeader(props: useRender.ComponentProps<"div">) {
  return useCardPart(
    "card-frame-header",
    cn(frameClassNames.header, "has-data-[slot=card-frame-action]:grid-cols-fill-auto"),
    props,
  );
}

function CardFrameTitle(props: useRender.ComponentProps<"div">) {
  return useCardPart("card-frame-title", frameClassNames.title, props);
}

function CardFrameDescription(props: useRender.ComponentProps<"div">) {
  return useCardPart("card-frame-description", frameClassNames.description, props);
}

function CardFrameAction(props: useRender.ComponentProps<"div">) {
  return useCardPart(
    "card-frame-action",
    "col-start-2 inline-flex self-center justify-self-end nth-3:row-span-2 nth-3:row-start-1",
    props,
  );
}

function CardFrameFooter(props: useRender.ComponentProps<"div">) {
  return useCardPart("card-frame-footer", frameClassNames.footer, props);
}

function CardHeader(props: useRender.ComponentProps<"div">) {
  return useCardPart(
    "card-header",
    "grid auto-rows-min items-start gap-1.5 p-6 in-[[data-slot=card]:has(>[data-slot=card-panel])]:pb-4 has-data-[slot=card-action]:grid-cols-fill-auto",
    props,
  );
}

function CardTitle(props: useRender.ComponentProps<"div">) {
  return useCardPart("card-title", "font-heading text-lg leading-none font-semibold", props);
}

function CardDescription(props: useRender.ComponentProps<"div">) {
  return useCardPart("card-description", "text-density-subheadline text-muted-foreground", props);
}

function CardAction(props: useRender.ComponentProps<"div">) {
  return useCardPart(
    "card-action",
    "col-start-2 row-span-2 row-start-1 inline-flex self-start justify-self-end",
    props,
  );
}

function CardPanel(props: useRender.ComponentProps<"div">) {
  return useCardPart(
    "card-panel",
    "flex-1 p-6 in-[[data-slot=card]:has(>[data-slot=card-footer]:not(.border-t))]:pb-0 in-[[data-slot=card]:has(>[data-slot=card-header]:not(.border-b))]:pt-0",
    props,
  );
}

function CardFooter(props: useRender.ComponentProps<"div">) {
  return useCardPart(
    "card-footer",
    "flex items-center p-6 in-[[data-slot=card]:has(>[data-slot=card-panel])]:pt-4",
    props,
  );
}

export {
  Card,
  CardFrame,
  CardFrameHeader,
  CardFrameTitle,
  CardFrameDescription,
  CardFrameAction,
  CardFrameFooter,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardPanel as CardContent,
  CardTitle,
};
