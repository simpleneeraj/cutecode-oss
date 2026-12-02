import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@cutecode/ui/components/empty";

export function EmptyUsage() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try a different search.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
