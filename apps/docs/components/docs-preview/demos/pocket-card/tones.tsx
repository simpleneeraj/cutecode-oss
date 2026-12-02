import { PocketCard } from "@cutecode/ui/tactile/pocket-card";
import { Tone } from "@cutecode/ui/tactile/tone";
import { Fragment } from "react";

export function PocketCardTones() {
  return (
    <Fragment>
      <PocketCard caption="Updated today" chips={["React"]} meta="12 snippets" title="Neutral" tone={Tone.Neutral} />
      <PocketCard caption="Updated today" chips={["React"]} meta="12 snippets" title="Gray" tone={Tone.Gray} />
      <PocketCard caption="Updated today" chips={["React"]} meta="12 snippets" title="Accent" tone={Tone.Accent} />
    </Fragment>
  );
}
