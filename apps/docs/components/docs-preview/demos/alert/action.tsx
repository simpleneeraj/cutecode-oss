import { Alert, AlertAction, AlertDescription, AlertTitle } from "@cutecode/ui/components/alert";
import { Button } from "@cutecode/ui/components/button";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";

export function AlertActionExample() {
  return (
    <Alert variant="warning">
      <DangerTriangleIcon aria-hidden="true" />
      <AlertTitle>Storage almost full</AlertTitle>
      <AlertDescription>You have used 95 percent of your space.</AlertDescription>
      <AlertAction>
        <Button size="sm" variant="gray">
          Manage
        </Button>
      </AlertAction>
    </Alert>
  );
}
