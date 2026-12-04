import { Alert, AlertAction, AlertDescription, AlertTitle } from "@cutecode/ui/components/alert";
import { Button } from "@cutecode/ui/components/button";
import { CardIcon } from "@solar-icons/react/linear/card";

export function AlertBillingIssue() {
  return (
    <Alert variant="error">
      <CardIcon aria-hidden="true" />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        The card ending in 4242 was declined. Update it by December 12 to keep your Pro plan.
      </AlertDescription>
      <AlertAction>
        <Button size="sm">Update card</Button>
      </AlertAction>
    </Alert>
  );
}
