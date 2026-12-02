import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";

export function FieldsetRadios() {
  return (
    <Fieldset render={<RadioGroup defaultValue="monthly" />}>
      <FieldsetLegend>Billing cycle</FieldsetLegend>
      <Label>
        <Radio value="monthly" />
        Monthly
      </Label>
      <Label>
        <Radio value="yearly" />
        Yearly
      </Label>
    </Fieldset>
  );
}
