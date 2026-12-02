import {
  Card,
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameFooter,
  CardFrameHeader,
  CardFrameTitle,
  CardPanel,
} from "@cutecode/ui/components/card";
import { Button } from "@cutecode/ui/components/button";

export function CardFrameExample() {
  return (
    <CardFrame>
      <CardFrameHeader>
        <CardFrameTitle>Recent snippets</CardFrameTitle>
        <CardFrameDescription>Your last two saves.</CardFrameDescription>
        <CardFrameAction>
          <Button size="sm" variant="gray">
            View all
          </Button>
        </CardFrameAction>
      </CardFrameHeader>
      <Card>
        <CardPanel>greet.ts</CardPanel>
      </Card>
      <Card>
        <CardPanel>format-date.ts</CardPanel>
      </Card>
      <CardFrameFooter>Synced a moment ago.</CardFrameFooter>
    </CardFrame>
  );
}
