import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";

export function FieldThumbnail() {
  return (
    <Field>
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="you@example.com" type="email" />
      <FieldDescription>Receipts go to this address.</FieldDescription>
    </Field>
  );
}
