import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { NumberField, NumberFieldGroup, NumberFieldInput } from "@cutecode/ui/components/number-field";

export function InputAmount() {
  return (
    <Field className="max-w-80">
      <FieldLabel>Invoice total</FieldLabel>
      <NumberField
        defaultValue={1200}
        format={{ style: "currency", currency: "USD" }}
        locale="en-US"
        min={0}
      >
        <NumberFieldGroup>
          <NumberFieldInput className="text-start" />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>Your client sees this total on the invoice.</FieldDescription>
    </Field>
  );
}
