import { Button } from "@cutecode/ui/components/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@cutecode/ui/components/card";

export function CardActionExample() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Five seats, billed monthly.</CardDescription>
        <CardAction>
          <Button size="sm" variant="gray">
            Manage
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  );
}
