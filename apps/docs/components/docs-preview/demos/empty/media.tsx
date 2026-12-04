import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@cutecode/ui/components/empty";
import { InboxIcon } from "@solar-icons/react/linear/inbox";
import { Fragment } from "react";

export function EmptyMediaVariants() {
  return (
    <Fragment>
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <InboxIcon aria-hidden="true" className="size-8" />
          </EmptyMedia>
          <EmptyTitle>Default media</EmptyTitle>
          <EmptyDescription>Plain, with no tile.</EmptyDescription>
        </EmptyHeader>
      </Empty>
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>Icon media</EmptyTitle>
          <EmptyDescription>A tile with stacked cards behind it.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </Fragment>
  );
}
