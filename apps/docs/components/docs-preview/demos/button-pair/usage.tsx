"use client";

import { ButtonPair } from "@cutecode/ui/tactile/button-pair";
import { Fragment, useState } from "react";

export function ButtonPairUsage() {
  const [choice, setChoice] = useState("Nothing chosen");

  return (
    <Fragment>
      <ButtonPair
        label="Save changes"
        onPrimaryClick={() => setChoice("Saved")}
        onSecondaryClick={() => setChoice("Discarded")}
        primary="Save"
        secondary="Discard"
      />
      <span>{choice}</span>
    </Fragment>
  );
}
