import { Alert, AlertTitle } from "@cutecode/ui/components/alert";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";

export function AlertTitleOnly() {
  return (
    <Alert variant="success">
      <CheckCircleIcon aria-hidden="true" />
      <AlertTitle>Changes saved</AlertTitle>
    </Alert>
  );
}
