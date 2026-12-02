import { PocketCard } from "@cutecode/ui/tactile/pocket-card";
import { Fragment } from "react";

export function PocketCardChips() {
  return (
    <Fragment>
      <PocketCard caption="Updated today" chips={["React", "Hooks", "Forms"]} meta="12 snippets" title="With chips" />
      <PocketCard caption="Updated today" meta="12 snippets" title="Without chips" />
    </Fragment>
  );
}
