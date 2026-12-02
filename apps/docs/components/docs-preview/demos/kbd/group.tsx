import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { Fragment } from "react";

export function KbdGroupExample() {
  return (
    <Fragment>
      <KbdGroup>
        <Kbd>Cmd</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>C</Kbd>
      </KbdGroup>
    </Fragment>
  );
}
