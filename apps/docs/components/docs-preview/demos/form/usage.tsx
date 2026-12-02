import { Button } from "@cutecode/ui/components/button";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";

export function FormUsage() {
  return (
    <Form>
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input />
      </Field>
      <Button type="submit">Save</Button>
    </Form>
  );
}
