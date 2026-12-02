import { Button } from "@cutecode/ui/components/button";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";

export function FormThumbnail() {
  return (
    <Form>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input placeholder="you@example.com" />
      </Field>
      <Button type="submit">Subscribe</Button>
    </Form>
  );
}
