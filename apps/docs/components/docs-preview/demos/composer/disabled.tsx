"use client";

import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";

export function ComposerDisabled() {
  return (
    <Composer className="max-w-md" disabled onSubmit={() => undefined}>
      <ComposerInput aria-label="Message #archive" placeholder="This channel is archived" />
      <ComposerActions>
        <ComposerSubmit />
      </ComposerActions>
    </Composer>
  );
}
