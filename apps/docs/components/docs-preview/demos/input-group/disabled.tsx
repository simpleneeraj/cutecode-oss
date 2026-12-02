import { InputGroup, InputGroupAddon, InputGroupInput } from "@cutecode/ui/components/input-group";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

export function InputGroupDisabled() {
  return (
    <InputGroup>
      <InputGroupAddon>
        <MagnifierIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search projects" disabled placeholder="Search projects" />
    </InputGroup>
  );
}
