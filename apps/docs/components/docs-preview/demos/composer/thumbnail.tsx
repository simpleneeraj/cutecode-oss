"use client";

import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";

export function ComposerThumbnail() {
  return (
    <Composer className="w-56" defaultValue="See you at 3" onSubmit={() => undefined}>
      <ComposerInput aria-label="Message" />
      <ComposerActions>
        <ComposerSubmit />
      </ComposerActions>
    </Composer>
  );
}
