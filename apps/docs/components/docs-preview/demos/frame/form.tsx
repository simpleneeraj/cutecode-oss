import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@cutecode/ui/components/frame";
import { Input } from "@cutecode/ui/components/input";

export function FrameForm() {
  return (
    <Frame>
      <FrameHeader>
        <FrameTitle>Profile</FrameTitle>
        <FrameDescription>How you appear when you share.</FrameDescription>
      </FrameHeader>
      <FramePanel>
        <Field>
          <FieldLabel>Display name</FieldLabel>
          <Input defaultValue="Ada Lovelace" type="text" />
          <FieldDescription>Readers see this next to your snippets.</FieldDescription>
        </Field>
      </FramePanel>
      <FrameFooter>
        <Button size="sm">Save changes</Button>
      </FrameFooter>
    </Frame>
  );
}
