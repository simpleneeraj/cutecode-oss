import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from "@cutecode/ui/components/preview-card";

export function PreviewCardDelay() {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        className="rounded-density-control-inner font-medium text-brand-ink underline underline-offset-4 outline-none focus-visible:shadow-focus"
        closeDelay={100}
        delay={200}
        href="https://base-ui.com/react/components/preview-card"
        rel="noreferrer"
        target="_blank"
      >
        Opens after 200 ms
      </PreviewCardTrigger>
      <PreviewCardPopup>
        <p className="text-muted-foreground">This card opens faster and closes 100 ms after the pointer leaves.</p>
      </PreviewCardPopup>
    </PreviewCard>
  );
}
