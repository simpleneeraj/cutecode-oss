import { InputGroup, InputGroupAddon, InputGroupInput } from "@cutecode/ui/components/input-group";
import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

export function KbdSearchField() {
  return (
    <InputGroup className="max-w-80">
      <InputGroupAddon>
        <MagnifierIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search docs" placeholder="Search docs" type="search" />
      <InputGroupAddon align="inline-end">
        <KbdGroup>
          <Kbd className="bg-background">Cmd</Kbd>
          <Kbd className="bg-background">K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>
  );
}
