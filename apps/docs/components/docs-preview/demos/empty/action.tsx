import { Button } from "@cutecode/ui/components/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@cutecode/ui/components/empty";

export function EmptyAction() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No team members</EmptyTitle>
        <EmptyDescription>Invite someone to start working together.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Invite</Button>
        <Button variant="ghost">Read the guide</Button>
      </EmptyContent>
    </Empty>
  );
}
