import { Button } from "@cutecode/ui/components/button";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@cutecode/ui/components/frame";

export function FramePreview() {
  return (
    <Frame>
      <FrameHeader>
        <FrameTitle>Plan</FrameTitle>
        <FrameDescription>You’re on Pro, billed yearly.</FrameDescription>
      </FrameHeader>
      <FramePanel>Your next payment is on 1 March.</FramePanel>
      <FrameFooter>
        <Button size="sm" variant="gray">
          Change plan
        </Button>
      </FrameFooter>
    </Frame>
  );
}
