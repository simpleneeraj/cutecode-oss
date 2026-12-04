import { Button } from "@cutecode/ui/components/button";
import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { Fragment } from "react";

export function KbdButtonHint() {
  return (
    <Fragment>
      <Button variant="gray">
        Discard
        <Kbd>Esc</Kbd>
      </Button>
      <Button>
        Send reply
        <KbdGroup>
          <Kbd>Cmd</Kbd>
          <Kbd>Enter</Kbd>
        </KbdGroup>
      </Button>
    </Fragment>
  );
}
