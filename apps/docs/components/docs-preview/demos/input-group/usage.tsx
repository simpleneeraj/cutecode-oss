import { InputGroup, InputGroupAddon, InputGroupInput } from "@cutecode/ui/components/input-group";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

export function InputGroupUsage() {
  return (
    <InputGroup>
      <InputGroupAddon>
        <MagnifierIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search" />
    </InputGroup>
  );
}
