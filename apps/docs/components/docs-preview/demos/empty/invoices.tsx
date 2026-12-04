import { Button } from "@cutecode/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@cutecode/ui/components/empty";
import { Frame, FrameDescription, FrameHeader, FramePanel, FrameTitle } from "@cutecode/ui/components/frame";
import { BillListIcon } from "@solar-icons/react/linear/bill-list";

export function EmptyInvoices() {
  return (
    <Frame className="w-full max-w-md min-w-0">
      <FrameHeader>
        <FrameTitle>Invoices</FrameTitle>
        <FrameDescription>Billing history for your workspace.</FrameDescription>
      </FrameHeader>
      <FramePanel>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <BillListIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>No invoices yet</EmptyTitle>
            <EmptyDescription>Your first invoice shows up here after you pick a plan.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>See plans</Button>
          </EmptyContent>
        </Empty>
      </FramePanel>
    </Frame>
  );
}
