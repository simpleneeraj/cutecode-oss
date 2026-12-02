import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from "@cutecode/ui/components/preview-card";

export function PreviewCardUsage() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="/docs/components">All components</PreviewCardTrigger>
      <PreviewCardPopup>Every part in the library, in one list.</PreviewCardPopup>
    </PreviewCard>
  );
}
