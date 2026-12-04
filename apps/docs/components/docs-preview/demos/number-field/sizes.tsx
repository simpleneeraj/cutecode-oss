import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@cutecode/ui/components/number-field";
import { Fragment } from "react";

export function NumberFieldSizes() {
  return (
    <Fragment>
      <NumberField className="w-32" defaultValue={1} size="sm">
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput aria-label="Quantity, small" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField className="w-32" defaultValue={1}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput aria-label="Quantity, default" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField className="w-32" defaultValue={1} size="lg">
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput aria-label="Quantity, large" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Fragment>
  );
}
