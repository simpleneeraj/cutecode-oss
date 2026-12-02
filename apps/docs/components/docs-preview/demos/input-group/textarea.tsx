"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@cutecode/ui/components/input-group";
import { useState } from "react";

const maximumLength = 280;

export function InputGroupTextareaFooter() {
  const [message, setMessage] = useState("");

  return (
    <InputGroup>
      <InputGroupTextarea
        aria-label="Message"
        maxLength={maximumLength}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Share an update with the team…"
        value={message}
      />
      <InputGroupAddon align="block-end">
        <InputGroupText>
          {message.length} of {maximumLength}
        </InputGroupText>
        <InputGroupButton className="ms-auto" disabled={!message} size="sm" variant="default">
          Post update
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
