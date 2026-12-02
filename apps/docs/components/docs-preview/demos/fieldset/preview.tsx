import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Input } from "@cutecode/ui/components/input";

export function FieldsetPreview() {
  return (
    <Fieldset>
      <FieldsetLegend>Billing address</FieldsetLegend>
      <Field>
        <FieldLabel>Street</FieldLabel>
        <Input defaultValue="12 Alder Lane" />
      </Field>
      <Field>
        <FieldLabel>City</FieldLabel>
        <Input defaultValue="Portland" />
      </Field>
    </Fieldset>
  );
}
