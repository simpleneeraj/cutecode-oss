"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { SortVerticalIcon } from "@solar-icons/react/linear/sort-vertical";
import * as React from "react";

import { cn } from "../lib/cn";
import type { InputProps } from "./input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group";
import { ComboboxChip, ComboboxChipRemove, ComboboxChips, ComboboxChipsInput, ComboboxContext } from "./combobox-chips";
import { comboboxClassNames } from "./combobox-classes";
import { popupClassNames } from "./popup-classes";
import { ScrollArea } from "./scroll-area";

function Combobox<Value, Multiple extends boolean | undefined = false>(
  props: ComboboxPrimitive.Root.Props<Value, Multiple>,
) {
  const [chipsElement, setChipsElement] = React.useState<HTMLDivElement | null>(null);
  return (
    <ComboboxContext.Provider value={{ chipsElement, setChipsElement }}>
      <ComboboxPrimitive.Root {...props} />
    </ComboboxContext.Provider>
  );
}

type ComboboxInputButtonsProps = {
  showTrigger: boolean;
  showClear: boolean;
  size: InputProps["size"];
  triggerProps?: ComboboxPrimitive.Trigger.Props;
  clearProps?: ComboboxPrimitive.Clear.Props;
};

function ComboboxInputButtons({ showTrigger, showClear, size, triggerProps, clearProps }: ComboboxInputButtonsProps) {
  const buttonSize = size === "sm" ? "icon-xs" : "icon-sm";

  return (
    <InputGroupAddon align="inline-end">
      {showTrigger && (
        <ComboboxTrigger
          className={comboboxClassNames.trigger}
          render={<InputGroupButton size={buttonSize} />}
          {...triggerProps}
        >
          <ComboboxPrimitive.Icon data-slot="combobox-icon">
            <SortVerticalIcon aria-hidden="true" />
          </ComboboxPrimitive.Icon>
        </ComboboxTrigger>
      )}
      {showClear && (
        <ComboboxClear aria-label="Clear" render={<InputGroupButton size={buttonSize} />} {...clearProps}>
          <CloseIcon aria-hidden="true" />
        </ComboboxClear>
      )}
    </InputGroupAddon>
  );
}

type ComboboxInputProps = Omit<ComboboxPrimitive.Input.Props, "size" | "className"> &
  Partial<Omit<ComboboxInputButtonsProps, "size">> & {
    className?: string;
    startAddon?: React.ReactNode;
    size?: InputProps["size"];
    ref?: React.Ref<HTMLInputElement>;
  };

function ComboboxInput({ className, startAddon, size = "default", ...props }: ComboboxInputProps) {
  const { showTrigger = true, showClear = false, triggerProps, clearProps, ...inputProps } = props;
  const hasButtons = showTrigger || showClear;

  return (
    <ComboboxPrimitive.InputGroup className={className} render={<InputGroup />}>
      {startAddon && (
        <InputGroupAddon aria-hidden="true" data-slot="combobox-start-addon">
          {startAddon}
        </InputGroupAddon>
      )}
      <ComboboxPrimitive.Input
        data-slot="combobox-input"
        render={<InputGroupInput nativeInput size={size} />}
        {...inputProps}
      />
      {hasButtons && (
        <ComboboxInputButtons
          clearProps={clearProps}
          showClear={showClear}
          showTrigger={showTrigger}
          size={size}
          triggerProps={triggerProps}
        />
      )}
    </ComboboxPrimitive.InputGroup>
  );
}

function ComboboxTrigger({ className, children, ...props }: ComboboxPrimitive.Trigger.Props) {
  return (
    <ComboboxPrimitive.Trigger className={className} data-slot="combobox-trigger" {...props}>
      {children}
    </ComboboxPrimitive.Trigger>
  );
}

type ComboboxPopupProps = ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, "align" | "sideOffset" | "alignOffset" | "side" | "anchor"> & {
    portalProps?: ComboboxPrimitive.Portal.Props;
  };

function ComboboxPopup({ className, anchor: anchorProp, portalProps, ...props }: ComboboxPopupProps) {
  const { side = "bottom", sideOffset = 4, align = "start", alignOffset, ...popupProps } = props;
  const { chipsElement } = React.useContext(ComboboxContext);
  const anchor = anchorProp ?? chipsElement ?? undefined;

  return (
    <ComboboxPrimitive.Portal {...portalProps}>
      <ComboboxPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={comboboxClassNames.positioner}
        data-slot="combobox-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <span className={cn(popupClassNames.anchored, popupClassNames.glass, className)}>
          <ComboboxPrimitive.Popup className={comboboxClassNames.popup} data-slot="combobox-popup" {...popupProps} />
        </span>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item className={cn(comboboxClassNames.item, className)} data-slot="combobox-item" {...props}>
      <ComboboxPrimitive.ItemIndicator className={comboboxClassNames.itemIndicator}>
        <CheckIcon aria-hidden="true" strokeWidth={2} />
      </ComboboxPrimitive.ItemIndicator>
      <div className={comboboxClassNames.itemText}>{children}</div>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxSeparator({ className, ...props }: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      className={cn(comboboxClassNames.separator, className)}
      data-slot="combobox-separator"
      {...props}
    />
  );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      className={cn(comboboxClassNames.group, className)}
      data-slot="combobox-group"
      {...props}
    />
  );
}

function ComboboxGroupLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      className={cn(comboboxClassNames.groupLabel, className)}
      data-slot="combobox-group-label"
      {...props}
    />
  );
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      className={cn(comboboxClassNames.empty, className)}
      data-slot="combobox-empty"
      {...props}
    />
  );
}

function ComboboxRow({ className, ...props }: ComboboxPrimitive.Row.Props) {
  return <ComboboxPrimitive.Row className={className} data-slot="combobox-row" {...props} />;
}

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ScrollArea scrollbarGutter scrollFade>
      <ComboboxPrimitive.List className={cn(comboboxClassNames.list, className)} data-slot="combobox-list" {...props} />
    </ScrollArea>
  );
}

function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props) {
  return <ComboboxPrimitive.Clear className={className} data-slot="combobox-clear" {...props} />;
}

function ComboboxStatus({ className, ...props }: ComboboxPrimitive.Status.Props) {
  return (
    <ComboboxPrimitive.Status
      className={cn(comboboxClassNames.status, className)}
      data-slot="combobox-status"
      {...props}
    />
  );
}

function ComboboxCollection(props: ComboboxPrimitive.Collection.Props) {
  return <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />;
}

const useComboboxFilter = ComboboxPrimitive.useFilter;

const createComboboxItems: typeof ComboboxPrimitive.createItems = ComboboxPrimitive.createItems;

export {
  Combobox,
  ComboboxChipsInput,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxPopup,
  ComboboxItem,
  ComboboxSeparator,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxEmpty,
  ComboboxValue,
  ComboboxList,
  ComboboxClear,
  ComboboxStatus,
  ComboboxRow,
  ComboboxCollection,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxContext,
  useComboboxFilter,
  createComboboxItems,
  ComboboxPrimitive,
};
