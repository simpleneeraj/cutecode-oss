import { Frame, FrameDescription, FrameHeader, FramePanel, FrameTitle } from "@cutecode/ui/components/frame";

export function FramePanels() {
  return (
    <Frame>
      <FrameHeader>
        <FrameTitle>Recent snippets</FrameTitle>
        <FrameDescription>Your last three saves.</FrameDescription>
      </FrameHeader>
      <FramePanel>greet.ts</FramePanel>
      <FramePanel>format-date.ts</FramePanel>
      <FramePanel>use-theme.ts</FramePanel>
    </Frame>
  );
}
