import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Input } from "@cutecode/ui/components/input";

export function FieldsetThumbnail() {
  return (
    <Fieldset>
      <FieldsetLegend>Billing address</FieldsetLegend>
      <Field>
        <FieldLabel>Street</FieldLabel>
        <Input defaultValue="12 Alder Lane" />
      </Field>
    </Fieldset>
  );
}
