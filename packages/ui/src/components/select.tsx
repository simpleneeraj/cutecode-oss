"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { AltArrowUpIcon } from "@solar-icons/react/linear/alt-arrow-up";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { SortVerticalIcon } from "@solar-icons/react/linear/sort-vertical";
import { Fragment } from "react";
import type * as React from "react";

import { cn } from "../lib/cn";
import { popupClassNames } from "./popup-classes";
import { stateClassNames } from "./state-classes";

const selectClassNames = {
  label:
    "inline-flex cursor-default items-center gap-2 text-density-subheadline font-medium text-foreground not-in-data-[slot=field]:mb-2",
  triggerIcon: "-me-1 size-4.5 text-muted-foreground sm:size-4",
  buttonValue: "flex-1 truncate in-data-placeholder:text-muted-foreground",
  value: "flex-1 truncate data-placeholder:text-muted-foreground",
  scrollUpArrow: "top-0 z-50 flex h-6 w-full cursor-default items-center justify-center",
  scrollDownArrow: "bottom-0 z-50 flex h-6 w-full cursor-default items-center justify-center",
  scrollArrowIcon: "relative size-4.5 sm:size-4",
  positioner: "z-50 select-none",
  popup: "group/select-popup origin-(--transform-origin) text-foreground outline-none",
  surface: "relative h-full min-w-(--anchor-width) overflow-hidden",
  list: "max-h-(--available-height) overflow-y-auto p-1 scroll-arrow-fade group-has-data-[slot=select-scroll-down-arrow]/select-popup:mask-b-from-(--arrow-fade) group-has-data-[slot=select-scroll-up-arrow]/select-popup:mask-t-from-(--arrow-fade)",
  item: "grid min-h-row grid-cols-[1rem_minmax(0,1fr)] items-center gap-2 rounded-density-control py-1 ps-row-inset pe-4 text-density-body outline-none in-data-[side=none]:min-w-anchor-inset data-disabled:pointer-events-none data-disabled:opacity-64 data-highlighted:bg-foreground/7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  itemIndicator: "col-start-1 text-foreground",
  itemText: "col-start-2 min-w-0 wrap-anywhere",
  separator: "mx-row-inset my-1 h-px bg-border",
  groupLabel: "px-row-inset py-1.5 text-density-footnote font-medium text-muted-foreground",
};

const Select: typeof SelectPrimitive.Root = SelectPrimitive.Root;

const selectTriggerVariants = cva(
  `hit-area relative inline-flex min-h-control-medium w-full min-w-36 items-center justify-between gap-2 rounded-density-field edge bg-card px-control-inset-medium text-start text-density-body text-foreground inset-ring inset-ring-input transition-shadow outline-none select-none not-disabled:inset-shadow-depth focus-visible:shadow-focus in-data-[slot=toolbar]:rounded-density-surface-inner ${stateClassNames.invalid} ${stateClassNames.disabled} [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4`,
  {
    defaultVariants: {
      size: "default",
    },
    variants: {
      size: {
        default: "",
        lg: "min-h-control-large",
        sm: "min-h-control-small gap-1.5 px-control-inset-small",
      },
    },
  },
);

function SelectLabel({ className, ...props }: SelectPrimitive.Label.Props) {
  return (
    <SelectPrimitive.Label className={cn(selectClassNames.label, className)} data-slot="select-label" {...props} />
  );
}

type SelectButtonProps = useRender.ComponentProps<"button"> & {
  size?: VariantProps<typeof selectTriggerVariants>["size"];
};

function SelectButton({ className, size, render, children, ...props }: SelectButtonProps) {
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] = render ? undefined : "button";

  const defaultProps = {
    children: (
      <Fragment>
        <span className={selectClassNames.buttonValue}>{children}</span>
        <SortVerticalIcon aria-hidden="true" className={selectClassNames.triggerIcon} />
      </Fragment>
    ),
    className: cn(selectTriggerVariants({ size }), "min-w-0", className),
    "data-slot": "select-button",
    type: typeValue,
  };

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(defaultProps, props),
    render,
  });
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & VariantProps<typeof selectTriggerVariants>) {
  return (
    <SelectPrimitive.Trigger
      className={cn(selectTriggerVariants({ size }), className)}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <SelectPrimitive.Icon data-slot="select-icon">
        <SortVerticalIcon aria-hidden="true" className={selectClassNames.triggerIcon} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value className={cn(selectClassNames.value, className)} data-slot="select-value" {...props} />
  );
}

function SelectScrollUpArrow() {
  return (
    <SelectPrimitive.ScrollUpArrow className={selectClassNames.scrollUpArrow} data-slot="select-scroll-up-arrow">
      <AltArrowUpIcon aria-hidden="true" className={selectClassNames.scrollArrowIcon} />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectScrollDownArrow() {
  return (
    <SelectPrimitive.ScrollDownArrow className={selectClassNames.scrollDownArrow} data-slot="select-scroll-down-arrow">
      <AltArrowDownIcon aria-hidden="true" className={selectClassNames.scrollArrowIcon} />
    </SelectPrimitive.ScrollDownArrow>
  );
}

type SelectPopupProps = SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "side" | "sideOffset" | "align" | "alignOffset" | "alignItemWithTrigger" | "anchor"
  > & {
    portalProps?: SelectPrimitive.Portal.Props;
  };

function splitPositionerProps({
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = true,
  anchor,
  ...popupProps
}: Omit<SelectPopupProps, "className" | "children" | "portalProps">) {
  return {
    positionerProps: { align, alignItemWithTrigger, alignOffset, anchor, side, sideOffset },
    popupProps,
  };
}

function SelectList({ className, children }: Pick<SelectPopupProps, "className" | "children">) {
  return (
    <div className={cn(selectClassNames.surface, popupClassNames.glass)}>
      <SelectPrimitive.List className={cn(selectClassNames.list, className)} data-slot="select-list">
        {children}
      </SelectPrimitive.List>
    </div>
  );
}

function SelectPopup({ className, children, portalProps, ...props }: SelectPopupProps) {
  const { positionerProps, popupProps } = splitPositionerProps(props);

  return (
    <SelectPrimitive.Portal {...portalProps}>
      <SelectPrimitive.Positioner
        className={selectClassNames.positioner}
        data-slot="select-positioner"
        {...positionerProps}
      >
        <SelectPrimitive.Popup className={selectClassNames.popup} data-slot="select-popup" {...popupProps}>
          <SelectScrollUpArrow />
          <SelectList className={className}>{children}</SelectList>
          <SelectScrollDownArrow />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item className={cn(selectClassNames.item, className)} data-slot="select-item" {...props}>
      <SelectPrimitive.ItemIndicator className={selectClassNames.itemIndicator}>
        <CheckIcon aria-hidden="true" strokeWidth={2} />
      </SelectPrimitive.ItemIndicator>
      <SelectPrimitive.ItemText className={selectClassNames.itemText}>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      className={cn(selectClassNames.separator, className)}
      data-slot="select-separator"
      {...props}
    />
  );
}

function SelectGroup(props: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectGroupLabel(props: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel className={selectClassNames.groupLabel} data-slot="select-group-label" {...props} />
  );
}

export {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectButton,
  selectTriggerVariants,
  SelectValue,
  SelectPopup,
  SelectPopup as SelectContent,
  SelectItem,
  SelectSeparator,
  SelectGroup,
  SelectGroupLabel,
  SelectPrimitive,
};
