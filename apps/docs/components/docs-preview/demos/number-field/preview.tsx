import { Field, FieldLabel } from "@cutecode/ui/components/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@cutecode/ui/components/number-field";

export function NumberFieldPreview() {
  return (
    <Field>
      <FieldLabel>Quantity</FieldLabel>
      <NumberField defaultValue={2}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}
