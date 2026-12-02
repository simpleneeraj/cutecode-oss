"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";

import { cn } from "../lib/cn";

function Field({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root className={cn("flex flex-col items-start gap-2", className)} data-slot="field" {...props} />
  );
}

function FieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      className={cn(
        "inline-flex items-center gap-2 text-density-body leading-4.5 font-medium text-foreground data-disabled:opacity-64 sm:leading-4",
        className,
      )}
      data-slot="field-label"
      {...props}
    />
  );
}

function FieldItem({ className, ...props }: FieldPrimitive.Item.Props) {
  return <FieldPrimitive.Item className={cn("flex", className)} data-slot="field-item" {...props} />;
}

function FieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      className={cn("text-density-footnote text-muted-foreground", className)}
      data-slot="field-description"
      {...props}
    />
  );
}

function FieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return (
    <FieldPrimitive.Error
      className={cn("text-density-footnote text-destructive-foreground", className)}
      data-slot="field-error"
      {...props}
    />
  );
}

const FieldControl: typeof FieldPrimitive.Control = FieldPrimitive.Control;
const FieldValidity: typeof FieldPrimitive.Validity = FieldPrimitive.Validity;

export { Field, FieldLabel, FieldDescription, FieldError, FieldControl, FieldItem, FieldValidity, FieldPrimitive };
