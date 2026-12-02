"use client";

import { Button } from "@cutecode/ui/components/button";
import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";
import { PaperclipIcon } from "@solar-icons/react/linear/paperclip";
import { useState } from "react";

export function ComposerWithActions() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Composer onSubmit={() => setCount(count + 1)}>
        <ComposerInput aria-label="Reply to ticket" placeholder="Write a reply…" />
        <ComposerActions>
          <Button aria-label="Attach a file" className="rounded-full" size="icon-sm" variant="ghost">
            <PaperclipIcon aria-hidden="true" />
          </Button>
          <ComposerSubmit />
        </ComposerActions>
      </Composer>
      <p aria-live="polite" className="text-density-footnote text-muted-foreground">
        {count === 1 ? "1 reply sent" : `${count} replies sent`}
      </p>
    </div>
  );
}
