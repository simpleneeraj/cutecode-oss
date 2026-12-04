"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { CloseIcon } from "@solar-icons/react/linear/close";
import * as React from "react";

import { cn } from "../lib/cn";
import { comboboxClassNames } from "./combobox-classes";
import { stateClassNames } from "./state-classes";

const ComboboxContext = React.createContext<{
  chipsElement: HTMLDivElement | null;
  setChipsElement: (element: HTMLDivElement | null) => void;
}>({
  chipsElement: null,
  setChipsElement: () => {},
});

function ComboboxChipsInput({
  className,
  size,
  ...props
}: Omit<ComboboxPrimitive.Input.Props, "size"> & {
  size?: "sm" | "default" | "lg" | number;
  ref?: React.Ref<HTMLInputElement>;
}) {
  const sizeValue = size ?? "default";

  return (
    <ComboboxPrimitive.Input
      className={cn(
        comboboxClassNames.chipsInput,
        sizeValue === "sm" ? comboboxClassNames.chipsInputSmall : comboboxClassNames.chipsInputDefault,
        className,
      )}
      data-size={typeof sizeValue === "string" ? sizeValue : undefined}
      data-slot="combobox-chips-input"
      size={typeof sizeValue === "number" ? sizeValue : undefined}
      {...props}
    />
  );
}

function ComboboxChips({
  className,
  children,
  startAddon,
  ...props
}: ComboboxPrimitive.Chips.Props & {
  startAddon?: React.ReactNode;
}) {
  const { setChipsElement } = React.useContext(ComboboxContext);

  return (
    <ComboboxPrimitive.Chips
      className={cn(comboboxClassNames.chips, stateClassNames.invalidWithin, stateClassNames.disabledWithin, className)}
      data-slot="combobox-chips"
      ref={setChipsElement}
      {...props}
    >
      {startAddon && (
        <div aria-hidden="true" className={comboboxClassNames.chipsStartAddon} data-slot="combobox-start-addon">
          {startAddon}
        </div>
      )}
      {children}
    </ComboboxPrimitive.Chips>
  );
}

function ComboboxChip({
  children,
  removeProps,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  removeProps?: ComboboxPrimitive.ChipRemove.Props;
}) {
  const labelId = React.useId();
  const generatedRemoveId = React.useId();
  const removeId = removeProps?.id ?? generatedRemoveId;

  return (
    <ComboboxPrimitive.Chip className={comboboxClassNames.chip} data-slot="combobox-chip" {...props}>
      <span id={labelId}>{children}</span>
      <ComboboxChipRemove aria-labelledby={`${removeId} ${labelId}`} {...removeProps} id={removeId} />
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipRemove(props: ComboboxPrimitive.ChipRemove.Props) {
  return (
    <ComboboxPrimitive.ChipRemove
      aria-label="Remove"
      className={comboboxClassNames.chipRemove}
      data-slot="combobox-chip-remove"
      {...props}
    >
      <CloseIcon aria-hidden="true" />
    </ComboboxPrimitive.ChipRemove>
  );
}

export { ComboboxContext, ComboboxChipsInput, ComboboxChips, ComboboxChip, ComboboxChipRemove };
