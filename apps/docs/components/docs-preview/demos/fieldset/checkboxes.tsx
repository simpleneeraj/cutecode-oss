import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Label } from "@cutecode/ui/components/label";

export function FieldsetCheckboxes() {
  return (
    <Fieldset render={<CheckboxGroup defaultValue={["email"]} />}>
      <FieldsetLegend>Notify me by</FieldsetLegend>
      <Label>
        <Checkbox value="email" />
        Email
      </Label>
      <Label>
        <Checkbox value="sms" />
        Text message
      </Label>
    </Fieldset>
  );
}
