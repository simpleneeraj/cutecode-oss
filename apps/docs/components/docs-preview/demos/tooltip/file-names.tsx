import { Card, CardPanel } from "@cutecode/ui/components/card";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { FileTextIcon } from "@solar-icons/react/linear/file-text";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { VideocameraIcon } from "@solar-icons/react/linear/videocamera";
import type { ReactNode } from "react";

const iconClassName = "size-5 shrink-0 text-muted-foreground";

type FileRowProps = {
  name: string;
  size: string;
  icon: ReactNode;
};

function FileRow({ name, size, icon }: FileRowProps) {
  return (
    <Tooltip trackCursorAxis="x">
      <TooltipTrigger
        render={
          <button
            className="flex min-w-0 items-center gap-3 rounded-control px-3 py-2 text-start outline-none hover:bg-accent focus-visible:shadow-focus"
            type="button"
          />
        }
      >
        {icon}
        <span className="min-w-0 flex-1 truncate text-density-body text-foreground">{name}</span>
        <span className="shrink-0 text-density-footnote text-muted-foreground tabular-nums">{size}</span>
      </TooltipTrigger>
      <TooltipPopup align="start">{name}</TooltipPopup>
    </Tooltip>
  );
}

export function TooltipFileNames() {
  return (
    <Card className="w-full max-w-80 min-w-0">
      <CardPanel className="flex flex-col gap-0.5 p-1.5">
        <FileRow
          icon={<FileTextIcon aria-hidden="true" className={iconClassName} />}
          name="Brand guidelines for the spring launch, final.pdf"
          size="4.2 MB"
        />
        <FileRow
          icon={<GalleryIcon aria-hidden="true" className={iconClassName} />}
          name="Homepage hero shots, light and dark.png"
          size="12 MB"
        />
        <FileRow
          icon={<VideocameraIcon aria-hidden="true" className={iconClassName} />}
          name="Onboarding walkthrough with voiceover.mp4"
          size="86 MB"
        />
      </CardPanel>
    </Card>
  );
}
