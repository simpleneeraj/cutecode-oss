import { Alert, AlertDescription, AlertTitle } from "@cutecode/ui/components/alert";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { CloseCircleIcon } from "@solar-icons/react/linear/close-circle";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";
import { InfoCircleIcon } from "@solar-icons/react/linear/info-circle";
import { Fragment } from "react";

export function AlertVariants() {
  return (
    <Fragment>
      <Alert>
        <InfoCircleIcon aria-hidden="true" />
        <AlertTitle>Default</AlertTitle>
        <AlertDescription>A neutral note.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoCircleIcon aria-hidden="true" />
        <AlertTitle>Info</AlertTitle>
        <AlertDescription>Something worth knowing.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CheckCircleIcon aria-hidden="true" />
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>Your profile was saved.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <DangerTriangleIcon aria-hidden="true" />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>Your plan ends in three days.</AlertDescription>
      </Alert>
      <Alert variant="error">
        <CloseCircleIcon aria-hidden="true" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>The payment could not be processed.</AlertDescription>
      </Alert>
    </Fragment>
  );
}
