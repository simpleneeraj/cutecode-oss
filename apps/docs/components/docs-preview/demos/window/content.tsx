import { Button } from "@cutecode/ui/components/button";
import { Window } from "@cutecode/ui/tactile/window";
import { Fragment } from "react";

export function WindowContent() {
  return (
    <Fragment>
      <Window title="Terminal">yarn install</Window>
      <Window title="Confirm">
        <Button>Save changes</Button>
      </Window>
    </Fragment>
  );
}
