"use client";

import type * as React from "react";
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { SortVerticalIcon } from "@solar-icons/react/linear/sort-vertical";

import { cn } from "../lib/cn";
import type { InputProps } from "./input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group";
import { popupClassNames } from "./popup-classes";
import { ScrollArea } from "./scroll-area";

const autocompleteClassNames = {
  trigger: "has-[+[data-slot=autocomplete-clear]]:hidden",
  positioner: "z-50 select-none",
  popup: "flex max-h-popup flex-1 flex-col text-foreground",
};

const Autocomplete: typeof AutocompletePrimitive.Root = AutocompletePrimitive.Root;

type AutocompleteInputButtonsProps = {
  showTrigger: boolean;
  showClear: boolean;
  size: InputProps["size"];
  triggerProps?: AutocompletePrimitive.Trigger.Props;
  clearProps?: AutocompletePrimitive.Clear.Props;
};

function AutocompleteInputButtons({
  showTrigger,
  showClear,
  size,
  triggerProps,
  clearProps,
}: AutocompleteInputButtonsProps) {
  const buttonSize = size === "sm" ? "icon-xs" : "icon-sm";

  return (
    <InputGroupAddon align="inline-end">
      {showTrigger && (
        <AutocompleteTrigger
          className={autocompleteClassNames.trigger}
          render={<InputGroupButton size={buttonSize} />}
          {...triggerProps}
        >
          <AutocompletePrimitive.Icon data-slot="autocomplete-icon">
            <SortVerticalIcon aria-hidden="true" />
          </AutocompletePrimitive.Icon>
        </AutocompleteTrigger>
      )}
      {showClear && (
        <AutocompleteClear aria-label="Clear" render={<InputGroupButton size={buttonSize} />} {...clearProps} />
      )}
    </InputGroupAddon>
  );
}

type AutocompleteInputProps = Omit<AutocompletePrimitive.Input.Props, "size" | "className"> &
  Partial<Omit<AutocompleteInputButtonsProps, "size">> & {
    className?: string;
    startAddon?: React.ReactNode;
    size?: InputProps["size"];
    ref?: React.Ref<HTMLInputElement>;
  };

function AutocompleteInput({ className, startAddon, size = "default", ...props }: AutocompleteInputProps) {
  const { showTrigger = false, showClear = false, triggerProps, clearProps, ...inputProps } = props;

  return (
    <AutocompletePrimitive.InputGroup className={className} render={<InputGroup />}>
      {startAddon && (
        <InputGroupAddon aria-hidden="true" data-slot="autocomplete-start-addon">
          {startAddon}
        </InputGroupAddon>
      )}
      <AutocompletePrimitive.Input
        data-slot="autocomplete-input"
        render={<InputGroupInput nativeInput size={size} />}
        {...inputProps}
      />
      {(showTrigger || showClear) && (
        <AutocompleteInputButtons
          clearProps={clearProps}
          showClear={showClear}
          showTrigger={showTrigger}
          size={size}
          triggerProps={triggerProps}
        />
      )}
    </AutocompletePrimitive.InputGroup>
  );
}

type AutocompletePopupProps = AutocompletePrimitive.Popup.Props &
  Pick<AutocompletePrimitive.Positioner.Props, "align" | "sideOffset" | "alignOffset" | "side" | "anchor"> & {
    portalProps?: AutocompletePrimitive.Portal.Props;
  };

function AutocompletePopup({ className, children, portalProps, ...props }: AutocompletePopupProps) {
  const { side = "bottom", sideOffset = 4, align = "start", alignOffset, anchor, ...popupProps } = props;

  return (
    <AutocompletePrimitive.Portal {...portalProps}>
      <AutocompletePrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={autocompleteClassNames.positioner}
        data-slot="autocomplete-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <span className={cn(popupClassNames.anchored, popupClassNames.glass, className)}>
          <AutocompletePrimitive.Popup
            className={autocompleteClassNames.popup}
            data-slot="autocomplete-popup"
            {...popupProps}
          >
            {children}
          </AutocompletePrimitive.Popup>
        </span>
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  );
}

function AutocompleteItem({ className, ...props }: AutocompletePrimitive.Item.Props) {
  return (
    <AutocompletePrimitive.Item
      className={cn(
        "flex min-h-row items-center gap-2 rounded-density-control px-row-inset py-1 text-density-body outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-64 data-highlighted:bg-foreground/7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="autocomplete-item"
      {...props}
    />
  );
}

function AutocompleteSeparator({ className, ...props }: AutocompletePrimitive.Separator.Props) {
  return (
    <AutocompletePrimitive.Separator
      className={cn("mx-row-inset my-1 h-px bg-border last:hidden", className)}
      data-slot="autocomplete-separator"
      {...props}
    />
  );
}

function AutocompleteGroup({ className, ...props }: AutocompletePrimitive.Group.Props) {
  return (
    <AutocompletePrimitive.Group
      className={cn("[[role=group]+&]:mt-1.5", className)}
      data-slot="autocomplete-group"
      {...props}
    />
  );
}

function AutocompleteGroupLabel({ className, ...props }: AutocompletePrimitive.GroupLabel.Props) {
  return (
    <AutocompletePrimitive.GroupLabel
      className={cn("px-row-inset py-1.5 text-density-footnote font-medium text-muted-foreground", className)}
      data-slot="autocomplete-group-label"
      {...props}
    />
  );
}

function AutocompleteEmpty({ className, ...props }: AutocompletePrimitive.Empty.Props) {
  return (
    <AutocompletePrimitive.Empty
      className={cn("text-center text-density-body text-muted-foreground not-empty:p-2", className)}
      data-slot="autocomplete-empty"
      {...props}
    />
  );
}

function AutocompleteRow(props: AutocompletePrimitive.Row.Props) {
  return <AutocompletePrimitive.Row data-slot="autocomplete-row" {...props} />;
}

function AutocompleteValue(props: AutocompletePrimitive.Value.Props) {
  return <AutocompletePrimitive.Value data-slot="autocomplete-value" {...props} />;
}

function AutocompleteList({ className, ...props }: AutocompletePrimitive.List.Props) {
  return (
    <ScrollArea scrollbarGutter scrollFade>
      <AutocompletePrimitive.List
        className={cn("not-empty:scroll-py-1 not-empty:p-1 in-data-has-overflow-y:pe-3", className)}
        data-slot="autocomplete-list"
        {...props}
      />
    </ScrollArea>
  );
}

function AutocompleteClear(props: AutocompletePrimitive.Clear.Props) {
  return (
    <AutocompletePrimitive.Clear data-slot="autocomplete-clear" render={<InputGroupButton />} {...props}>
      <CloseIcon aria-hidden="true" />
    </AutocompletePrimitive.Clear>
  );
}

function AutocompleteStatus({ className, ...props }: AutocompletePrimitive.Status.Props) {
  return (
    <AutocompletePrimitive.Status
      className={cn("px-3 py-2 text-density-footnote font-medium text-muted-foreground empty:m-0 empty:p-0", className)}
      data-slot="autocomplete-status"
      {...props}
    />
  );
}

function AutocompleteCollection(props: AutocompletePrimitive.Collection.Props) {
  return <AutocompletePrimitive.Collection data-slot="autocomplete-collection" {...props} />;
}

function AutocompleteTrigger(props: AutocompletePrimitive.Trigger.Props) {
  return <AutocompletePrimitive.Trigger data-slot="autocomplete-trigger" {...props} />;
}

const useAutocompleteFilter = AutocompletePrimitive.useFilter;

export {
  Autocomplete,
  AutocompleteInput,
  AutocompleteTrigger,
  AutocompletePopup,
  AutocompleteItem,
  AutocompleteSeparator,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteEmpty,
  AutocompleteValue,
  AutocompleteList,
  AutocompleteClear,
  AutocompleteStatus,
  AutocompleteRow,
  AutocompleteCollection,
  useAutocompleteFilter,
  AutocompletePrimitive,
};
