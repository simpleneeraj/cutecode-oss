import { PreviewCard, PreviewCardTrigger } from "@cutecode/ui/components/preview-card";

export function PreviewCardThumbnail() {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        className="rounded-density-control-inner font-medium text-brand-ink underline underline-offset-4 outline-none focus-visible:shadow-focus"
        render={<span />}
      >
        Base UI
      </PreviewCardTrigger>
    </PreviewCard>
  );
}
