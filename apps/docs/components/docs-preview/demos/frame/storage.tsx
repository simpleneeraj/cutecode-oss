import { Button } from "@cutecode/ui/components/button";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@cutecode/ui/components/frame";
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@cutecode/ui/components/meter";

const storageBreakdown = [
  { id: "images", label: "Images", size: "4.1 GB" },
  { id: "videos", label: "Videos", size: "1.8 GB" },
  { id: "fonts", label: "Fonts", size: "0.5 GB" },
];

export function FrameStorage() {
  return (
    <Frame className="w-full max-w-md min-w-0">
      <FrameHeader>
        <FrameTitle>Storage</FrameTitle>
        <FrameDescription>Your team has used 6.4 GB of 10 GB.</FrameDescription>
      </FrameHeader>
      <FramePanel>
        <Meter value={64}>
          <div className="flex items-center justify-between gap-4">
            <MeterLabel>Team files</MeterLabel>
            <MeterValue />
          </div>
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
      </FramePanel>
      <FramePanel>
        <dl className="flex flex-col gap-2 text-sm">
          {storageBreakdown.map((item) => (
            <div className="flex items-center justify-between gap-4" key={item.id}>
              <dt className="text-muted-foreground">{item.label}</dt>
              <dd className="tabular-nums">{item.size}</dd>
            </div>
          ))}
        </dl>
      </FramePanel>
      <FrameFooter>
        <Button size="sm" variant="gray">
          Add storage
        </Button>
      </FrameFooter>
    </Frame>
  );
}
