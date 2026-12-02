import { Frame, FrameHeader, FramePanel, FrameTitle } from "@cutecode/ui/components/frame";

export function FrameThumbnail() {
  return (
    <Frame>
      <FrameHeader>
        <FrameTitle>Recent snippets</FrameTitle>
      </FrameHeader>
      <FramePanel>greet.ts</FramePanel>
      <FramePanel>format-date.ts</FramePanel>
    </Frame>
  );
}
