import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";

export function FieldUsage() {
  return (
    <Field name="name">
      <FieldLabel>Name</FieldLabel>
      <Input />
    </Field>
  );
}
