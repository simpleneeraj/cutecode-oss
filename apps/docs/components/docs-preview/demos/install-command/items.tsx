import { InstallCommand } from "@cutecode/ui/tactile/install-command";
import { Fragment } from "react";

export function InstallCommandItems() {
  return (
    <Fragment>
      <InstallCommand item="@cutecode/dialog" />
      <InstallCommand item="@cutecode/price-card" />
    </Fragment>
  );
}
