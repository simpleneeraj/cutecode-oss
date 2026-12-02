import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from "@cutecode/ui/components/preview-card";

export function PreviewCardPlacement() {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        className="rounded-density-control-inner font-medium text-brand-ink underline underline-offset-4 outline-none focus-visible:shadow-focus"
        href="https://base-ui.com/react/components/preview-card"
        rel="noreferrer"
        target="_blank"
      >
        Opens above, aligned to the start
      </PreviewCardTrigger>
      <PreviewCardPopup align="start" side="top" sideOffset={8}>
        <p className="text-muted-foreground">Set side and align on the popup to place it.</p>
      </PreviewCardPopup>
    </PreviewCard>
  );
}
