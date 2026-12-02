import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@cutecode/ui/components/number-field";

export function NumberFieldRange() {
  return (
    <Field>
      <FieldLabel>Guests</FieldLabel>
      <NumberField defaultValue={2} max={8} min={1}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>Between 1 and 8 guests.</FieldDescription>
    </Field>
  );
}
