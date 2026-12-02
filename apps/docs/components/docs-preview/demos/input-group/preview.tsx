import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@cutecode/ui/components/input-group";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

export function InputGroupPreview() {
  return (
    <InputGroup>
      <InputGroupAddon>
        <MagnifierIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search projects" placeholder="Search projects" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>12 results</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}
