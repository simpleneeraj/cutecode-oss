"use client";

import { Button } from "@cutecode/ui/components/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { CodeFileIcon } from "@solar-icons/react/linear/code-file";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { useState } from "react";

const files = ["page.tsx", "layout.tsx", "globals.css"];

export function CollapsibleFileTree() {
  const [selectedFile, setSelectedFile] = useState(files[0]);

  return (
    <Collapsible className="flex w-full max-w-60 min-w-0 flex-col gap-1" defaultOpen>
      <CollapsibleTrigger
        className="w-full justify-start data-panel-open:[&>svg:first-child]:rotate-90"
        render={<Button size="sm" variant="ghost" />}
      >
        <AltArrowRightIcon aria-hidden="true" className="transition-transform motion-reduce:transition-none" />
        <FolderIcon aria-hidden="true" />
        <span className="truncate">app</span>
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <ul className="flex flex-col gap-1 ps-6">
          {files.map((file) => {
            const isSelected = file === selectedFile;
            return (
              <li key={file}>
                <Button
                  aria-current={isSelected}
                  className="w-full justify-start"
                  onClick={() => setSelectedFile(file)}
                  size="sm"
                  variant={isSelected ? "gray" : "ghost"}
                >
                  <CodeFileIcon aria-hidden="true" />
                  <span className="truncate">{file}</span>
                </Button>
              </li>
            );
          })}
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}
