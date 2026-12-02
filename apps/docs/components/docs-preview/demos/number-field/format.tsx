import { Field, FieldLabel } from "@cutecode/ui/components/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@cutecode/ui/components/number-field";

export function NumberFieldFormat() {
  return (
    <Field>
      <FieldLabel>Budget</FieldLabel>
      <NumberField defaultValue={250} format={{ style: "currency", currency: "USD" }} locale="en-US" step={25}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}
