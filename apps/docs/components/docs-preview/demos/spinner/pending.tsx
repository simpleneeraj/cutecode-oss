import { Button } from "@cutecode/ui/components/button";
import { Spinner } from "@cutecode/ui/components/spinner";

export function SpinnerPending() {
  return (
    <Button aria-busy="true" disabled>
      <Spinner aria-hidden="true" />
      Saving…
    </Button>
  );
}
