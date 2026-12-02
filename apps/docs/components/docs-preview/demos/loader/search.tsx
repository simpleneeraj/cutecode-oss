import { InputGroup, InputGroupAddon, InputGroupInput } from "@cutecode/ui/components/input-group";
import { Loader, LoaderSize } from "@cutecode/ui/components/loader";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

export function LoaderSearch() {
  return (
    <InputGroup className="max-w-xs">
      <InputGroupAddon>
        <MagnifierIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search snippets" defaultValue="useTheme" type="search" />
      <InputGroupAddon align="inline-end">
        <Loader label="Searching…" size={LoaderSize.Small} />
      </InputGroupAddon>
    </InputGroup>
  );
}
