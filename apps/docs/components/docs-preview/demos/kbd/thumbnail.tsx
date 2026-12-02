import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { Fragment } from "react";

export function KbdThumbnail() {
  return (
    <Fragment>
      <KbdGroup>
        <Kbd>Cmd</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <Kbd>Esc</Kbd>
    </Fragment>
  );
}
