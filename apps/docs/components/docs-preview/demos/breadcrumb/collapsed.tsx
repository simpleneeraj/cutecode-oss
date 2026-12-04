"use client";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@cutecode/ui/components/breadcrumb";
import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuItem, MenuPopup, MenuTrigger } from "@cutecode/ui/components/menu";
import { CodeFileIcon } from "@solar-icons/react/linear/code-file";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { Fragment, useState } from "react";

const filePath = ["Snippets", "Work", "Cute UI", "Components", "Navigation", "breadcrumb.tsx"];
const visibleTailLength = 2;

type Step = { name: string; index: number };

function toSteps(names: string[]): Step[] {
  return names.map((name, index) => ({ index, name }));
}

export function BreadcrumbCollapsed() {
  const [currentIndex, setCurrentIndex] = useState(filePath.length - 1);
  const trail = toSteps(filePath.slice(0, currentIndex + 1));
  const isLong = trail.length > visibleTailLength + 1;
  const hiddenSteps = isLong ? trail.slice(1, -visibleTailLength) : [];
  const tailSteps = isLong ? trail.slice(-visibleTailLength) : trail.slice(1);
  const parentSteps = tailSteps.slice(0, -1);
  const nextName = filePath[currentIndex + 1];
  const isNextFile = currentIndex + 1 === filePath.length - 1;

  return (
    <div className="flex min-w-0 flex-col items-start gap-3">
      <Breadcrumb>
        <BreadcrumbList>
          {currentIndex > 0 ? (
            <StepLink onSelect={setCurrentIndex} step={trail[0]} />
          ) : (
            <CurrentStep name={trail[0].name} />
          )}
          {hiddenSteps.length > 0 ? <HiddenSteps onSelect={setCurrentIndex} steps={hiddenSteps} /> : null}
          {parentSteps.map((step) => (
            <StepLink key={step.name} onSelect={setCurrentIndex} step={step} />
          ))}
          {currentIndex > 0 ? <CurrentStep name={filePath[currentIndex]} /> : null}
        </BreadcrumbList>
      </Breadcrumb>
      {nextName ? (
        <Button onClick={() => setCurrentIndex(currentIndex + 1)} size="sm" variant="ghost">
          {isNextFile ? <CodeFileIcon aria-hidden="true" /> : <FolderIcon aria-hidden="true" />}
          {nextName}
        </Button>
      ) : null}
    </div>
  );
}

function StepLink({ step, onSelect }: { step: Step; onSelect: (index: number) => void }) {
  return (
    <Fragment>
      <BreadcrumbItem>
        <BreadcrumbLink onClick={() => onSelect(step.index)} render={<button type="button" />}>
          {step.name}
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
    </Fragment>
  );
}

function CurrentStep({ name }: { name: string }) {
  return (
    <BreadcrumbItem className="min-w-0">
      <BreadcrumbPage className="truncate">{name}</BreadcrumbPage>
    </BreadcrumbItem>
  );
}

function HiddenSteps({ steps, onSelect }: { steps: Step[]; onSelect: (index: number) => void }) {
  return (
    <Fragment>
      <BreadcrumbItem>
        <Menu>
          <MenuTrigger render={<Button size="icon-xs" variant="plain" />}>
            <BreadcrumbEllipsis />
          </MenuTrigger>
          <MenuPopup align="start">
            {steps.map((step) => (
              <MenuItem key={step.name} onClick={() => onSelect(step.index)}>
                <FolderIcon aria-hidden="true" />
                {step.name}
              </MenuItem>
            ))}
          </MenuPopup>
        </Menu>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
    </Fragment>
  );
}
