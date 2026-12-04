"use client";

import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";
import { useId, useState } from "react";

const characterLimit = 280;

export function ComposerCharacterLimit() {
  const countId = useId();
  const [length, setLength] = useState(0);
  const [updates, setUpdates] = useState<{ id: number; text: string }[]>([]);
  const remaining = characterLimit - length;

  function postUpdate(text: string) {
    setUpdates([{ id: updates.length + 1, text }, ...updates]);
    setLength(0);
  }

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <Composer onSubmit={postUpdate}>
        <ComposerInput
          aria-describedby={countId}
          aria-label="Status update"
          maxLength={characterLimit}
          onChange={(event) => setLength(event.currentTarget.value.length)}
          placeholder="Shipped the new invoice export today…"
        />
        <ComposerActions>
          <p className="ps-2 text-density-footnote text-muted-foreground tabular-nums" id={countId}>
            {remaining === 1 ? "1 character left" : `${remaining} characters left`}
          </p>
          <ComposerSubmit aria-label="Post update" />
        </ComposerActions>
      </Composer>
      <ul aria-label="Your updates" className="flex flex-col gap-2">
        {updates.map((update) => (
          <li className="text-density-footnote break-words text-muted-foreground" key={update.id}>
            {update.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
