"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import {
  Composer,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
} from "@cutecode/ui/components/composer";
import { useState } from "react";

const people = [
  { id: "priya", label: "Priya Shah" },
  { id: "jordan", label: "Jordan Kim" },
  { id: "maya", label: "Maya Chen" },
];

function readInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("");
}

export function ComposerPreview() {
  const [lastSent, setLastSent] = useState("");

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Composer mentions={{ trigger: "@", items: people }} onSubmit={setLastSent}>
        <ComposerInput aria-label="Message #design" placeholder="Type @ to mention someone…" />
        <ComposerPopup>
          <ComposerList>
            {(person) => (
              <ComposerItem key={person.id} value={person}>
                <Avatar className="size-6">
                  <AvatarFallback>{readInitials(person.label)}</AvatarFallback>
                </Avatar>
                {person.label}
              </ComposerItem>
            )}
          </ComposerList>
        </ComposerPopup>
        <ComposerActions>
          <ComposerSubmit />
        </ComposerActions>
      </Composer>
      <p aria-live="polite" className="text-density-footnote text-muted-foreground">
        {lastSent ? `Sent: “${lastSent}”` : "Press Enter to send, Shift and Enter for a new line."}
      </p>
    </div>
  );
}
