"use client";

import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";

export function ComposerUsage() {
  return (
    <Composer onSubmit={(text) => console.info(text)}>
      <ComposerInput aria-label="Message" placeholder="Write a message…" />
      <ComposerActions>
        <ComposerSubmit />
      </ComposerActions>
    </Composer>
  );
}
