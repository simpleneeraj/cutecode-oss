import { Button } from "@cutecode/ui/components/button";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

export function CommandThumbnail() {
  return (
    <Button render={<span />} variant="outline">
      <MagnifierIcon aria-hidden="true" />
      Search commands
    </Button>
  );
}
