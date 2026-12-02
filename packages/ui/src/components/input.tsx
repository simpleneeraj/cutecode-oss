"use client";

import { Input as InputPrimitive } from "@base-ui/react/input";
import type * as React from "react";

import { cn } from "../lib/cn";
import { stateClassNames } from "./state-classes";

type InputProps = Omit<InputPrimitive.Props & React.RefAttributes<HTMLInputElement>, "size"> & {
  size?: "sm" | "default" | "lg" | number;
  unstyled?: boolean;
  nativeInput?: boolean;
};

const inputControlClassName = `relative inline-flex w-full rounded-density-field edge bg-card text-density-body text-foreground inset-ring inset-ring-input transition-shadow in-data-[slot=toolbar]:rounded-control has-focus-visible:shadow-focus has-autofill:bg-foreground/4 ${stateClassNames.invalidWithin} ${stateClassNames.disabledWithin}`;

function Input({ className, size = "default", unstyled = false, nativeInput = false, style, ...props }: InputProps) {
  const inputClassName = cn(
    "h-control-medium w-full min-w-0 rounded-inherit bg-transparent px-control-inset-medium outline-none autofill-steady placeholder:text-muted-foreground/72",
    size === "sm" && "h-7.5 px-control-inset-small sm:h-6.5",
    size === "lg" && "h-9.5 sm:h-8.5",
    props.type === "search" &&
      "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
    props.type === "file" &&
      "text-muted-foreground file:me-3 file:bg-transparent file:text-density-subheadline file:font-medium file:text-foreground",
  );

  return (
    <span
      className={
        cn(
          !unstyled && inputControlClassName,
          !unstyled && props.type === "search" && "rounded-control bg-muted inset-ring-0",
          className,
        ) || undefined
      }
      data-size={size}
      data-slot="input-control"
    >
      {nativeInput ? (
        <input
          className={inputClassName}
          data-slot="input"
          size={typeof size === "number" ? size : undefined}
          style={typeof style === "function" ? undefined : style}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      ) : (
        <InputPrimitive
          className={inputClassName}
          data-slot="input"
          size={typeof size === "number" ? size : undefined}
          style={style}
          {...props}
        />
      )}
    </span>
  );
}

export { Input, type InputProps, InputPrimitive };
