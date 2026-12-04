import { Frame, FrameDescription, FrameHeader, FramePanel, FrameTitle } from "@cutecode/ui/components/frame";

const recentSnippets = [
  { name: "greet.ts", edited: "2 hours ago" },
  { name: "format-date.ts", edited: "Yesterday" },
  { name: "use-theme.ts", edited: "Monday" },
];

export function FramePanels() {
  return (
    <Frame className="w-full max-w-md min-w-0">
      <FrameHeader>
        <FrameTitle>Recent snippets</FrameTitle>
        <FrameDescription>Your last three saves.</FrameDescription>
      </FrameHeader>
      {recentSnippets.map((snippet) => (
        <FramePanel className="flex min-w-0 items-center justify-between gap-4" key={snippet.name}>
          <span className="truncate font-mono text-sm">{snippet.name}</span>
          <span className="shrink-0 text-sm text-muted-foreground">{snippet.edited}</span>
        </FramePanel>
      ))}
    </Frame>
  );
}
