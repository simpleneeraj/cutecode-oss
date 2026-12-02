"use client";

import { ButtonPair } from "@cutecode/ui/tactile/button-pair";

function ignorePress() {
  return undefined;
}

export function ButtonPairThumbnail() {
  return (
    <ButtonPair
      label="Save changes"
      onPrimaryClick={ignorePress}
      onSecondaryClick={ignorePress}
      primary="Save"
      secondary="Discard"
    />
  );
}
