import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";

export function FieldDisabled() {
  return (
    <Field disabled>
      <FieldLabel>Workspace</FieldLabel>
      <Input defaultValue="Acme" />
      <FieldDescription>Only owners can rename it.</FieldDescription>
    </Field>
  );
}
