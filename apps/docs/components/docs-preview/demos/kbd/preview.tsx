import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { Fragment } from "react";

export function KbdPreview() {
  return (
    <Fragment>
      <Kbd>Esc</Kbd>
      <KbdGroup>
        <Kbd>Cmd</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Shift</Kbd>
        <Kbd>Tab</Kbd>
      </KbdGroup>
    </Fragment>
  );
}
