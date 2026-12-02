import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@cutecode/ui/components/input-group";

export function InputGroupTextAddon() {
  return (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Website" placeholder="your-studio" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}
