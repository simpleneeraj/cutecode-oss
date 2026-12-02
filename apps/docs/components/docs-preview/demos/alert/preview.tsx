import { Alert, AlertDescription, AlertTitle } from "@cutecode/ui/components/alert";
import { InfoCircleIcon } from "@solar-icons/react/linear/info-circle";

export function AlertPreview() {
  return (
    <Alert variant="info">
      <InfoCircleIcon aria-hidden="true" />
      <AlertTitle>Update available</AlertTitle>
      <AlertDescription>Restart the app to use the new version.</AlertDescription>
    </Alert>
  );
}
