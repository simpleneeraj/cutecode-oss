"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn";
import { frameClassNames } from "./frame-classes";

function Frame({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      frameClassNames.tray,
      "rounded-density-overlay p-1.5 *:data-[slot=frame-footer]:px-4.5 *:data-[slot=frame-header]:px-4.5 *:[[data-slot=frame-panel]+[data-slot=frame-panel]]:mt-1.5",
      className,
    ),
    "data-slot": "frame",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function FramePanel({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(frameClassNames.panel, "rounded-density-overlay-inner p-4.5", className),
    "data-slot": "frame-panel",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function FrameHeader({ className, render, ...props }: useRender.ComponentProps<"header">) {
  const defaultProps = {
    className: cn(frameClassNames.header, className),
    "data-slot": "frame-header",
  };

  return useRender({
    defaultTagName: "header",
    props: mergeProps<"header">(defaultProps, props),
    render,
  });
}

function FrameTitle({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(frameClassNames.title, className),
    "data-slot": "frame-title",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function FrameDescription({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(frameClassNames.description, className),
    "data-slot": "frame-description",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function FrameFooter({ className, render, ...props }: useRender.ComponentProps<"footer">) {
  const defaultProps = {
    className: cn(frameClassNames.footer, className),
    "data-slot": "frame-footer",
  };

  return useRender({
    defaultTagName: "footer",
    props: mergeProps<"footer">(defaultProps, props),
    render,
  });
}

export { Frame, FramePanel, FrameHeader, FrameTitle, FrameDescription, FrameFooter };
