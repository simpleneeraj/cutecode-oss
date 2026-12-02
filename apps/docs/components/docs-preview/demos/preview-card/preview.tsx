import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from "@cutecode/ui/components/preview-card";

export function PreviewCardPreview() {
  return (
    <p className="max-w-80 text-density-body text-muted-foreground">
      Cute UI is built on{" "}
      <PreviewCard>
        <PreviewCardTrigger
          className="rounded-density-control-inner font-medium text-brand-ink underline underline-offset-4 outline-none focus-visible:shadow-focus"
          href="https://base-ui.com"
          rel="noreferrer"
          target="_blank"
        >
          Base UI
        </PreviewCardTrigger>
        <PreviewCardPopup>
          <p className="font-medium text-foreground">Base UI</p>
          <p className="text-muted-foreground">Unstyled React parts for accessible menus, dialogs, fields and more.</p>
        </PreviewCardPopup>
      </PreviewCard>{" "}
      primitives.
    </p>
  );
}
