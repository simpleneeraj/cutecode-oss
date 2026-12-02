import { Alert, AlertDescription, AlertTitle } from "@cutecode/ui/components/alert";

export function AlertUsage() {
  return (
    <Alert>
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>Your changes are saved as a draft.</AlertDescription>
    </Alert>
  );
}
