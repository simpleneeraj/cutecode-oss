import { Field, FieldDescription, FieldItem, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";

export function FieldItemExample() {
  return (
    <Field>
      <FieldItem>
        <FieldLabel>
          <Switch defaultChecked />
          Email updates
        </FieldLabel>
      </FieldItem>
      <FieldDescription>Product news once a month.</FieldDescription>
    </Field>
  );
}
