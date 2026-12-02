import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";

export function SwitchPreview() {
  return (
    <Field>
      <FieldLabel>
        <Switch defaultChecked />
        Notifications
      </FieldLabel>
    </Field>
  );
}
