"use client";

import { ButtonPair } from "@cutecode/ui/tactile/button-pair";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { CloseCircleIcon } from "@solar-icons/react/linear/close-circle";
import { Fragment } from "react";

function ignorePress() {
  return undefined;
}

export function ButtonPairIcons() {
  return (
    <ButtonPair
      label="Review request"
      onPrimaryClick={ignorePress}
      onSecondaryClick={ignorePress}
      primary={
        <Fragment>
          <CheckCircleIcon aria-hidden="true" />
          Approve
        </Fragment>
      }
      secondary={
        <Fragment>
          <CloseCircleIcon aria-hidden="true" />
          Decline
        </Fragment>
      }
    />
  );
}
