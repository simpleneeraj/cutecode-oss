import { Folder } from "@cutecode/ui/tactile/folder";
import { Tone } from "@cutecode/ui/tactile/tone";
import { Fragment } from "react";

export function FolderTones() {
  return (
    <Fragment>
      <Folder count="4 items" title="Neutral" tone={Tone.Neutral} />
      <Folder count="4 items" title="Gray" tone={Tone.Gray} />
      <Folder count="4 items" title="Accent" tone={Tone.Accent} />
    </Fragment>
  );
}
