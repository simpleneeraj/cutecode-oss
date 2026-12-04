"use client";

import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "../lib/cn";
import { stateClassNames } from "./state-classes";

const inputVariants = cva(
  "h-control-medium w-full min-w-0 rounded-inherit bg-transparent px-control-inset-medium outline-none autofill-steady placeholder:text-muted-foreground/72",
  {
    defaultVariants: {
      size: "default",
    },
    variants: {
      size: {
        default: "",
        lg: "h-9.5 sm:h-8.5",
        sm: "h-7.5 px-control-inset-small sm:h-6.5",
      },
    },
  },
);

type InputSize = NonNullable<VariantProps<typeof inputVariants>["size"]>;

type InputProps = Omit<InputPrimitive.Props & React.RefAttributes<HTMLInputElement>, "size"> & {
  size?: InputSize | number;
  unstyled?: boolean;
  nativeInput?: boolean;
};

const inputControlClassName = `relative inline-flex w-full rounded-density-field edge bg-card text-density-body text-foreground inset-ring inset-ring-input transition-shadow in-data-[slot=toolbar]:rounded-density-surface-inner has-focus-visible:shadow-focus has-autofill:bg-foreground/4 ${stateClassNames.invalidWithin} ${stateClassNames.disabledWithin}`;

function inputFieldClassName(size: InputProps["size"], type: InputProps["type"]) {
  return cn(
    inputVariants({ size: typeof size === "number" ? undefined : size }),
    type === "search" &&
      "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
    type === "file" &&
      "text-muted-foreground file:me-3 file:bg-transparent file:text-density-subheadline file:font-medium file:text-foreground",
  );
}

function inputControlClassNameFor(unstyled: boolean, type: InputProps["type"], className: InputProps["className"]) {
  return (
    cn(
      !unstyled && inputControlClassName,
      !unstyled && type === "search" && "rounded-control bg-muted inset-ring-0",
      className,
    ) || undefined
  );
}

function Input({ className, size = "default", unstyled = false, nativeInput = false, ...props }: InputProps) {
  const inputClassName = inputFieldClassName(size, props.type);
  const nativeSize = typeof size === "number" ? size : undefined;

  return (
    <span
      className={inputControlClassNameFor(unstyled, props.type, className)}
      data-size={size}
      data-slot="input-control"
    >
      {nativeInput ? (
        <input
          className={inputClassName}
          data-slot="input"
          size={nativeSize}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          style={typeof props.style === "function" ? undefined : props.style}
        />
      ) : (
        <InputPrimitive className={inputClassName} data-slot="input" size={nativeSize} {...props} />
      )}
    </span>
  );
}

export { Input, type InputProps, InputPrimitive, inputVariants };
