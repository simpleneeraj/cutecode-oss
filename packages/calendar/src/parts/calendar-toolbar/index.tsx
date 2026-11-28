"use client";

import { AltArrowLeftIcon } from "@solar-icons/react/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { Button } from "@cutecode/ui/components/button";
import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cutecode/ui/components/tooltip";

import { use } from "react";

import { PluginRuntimeContext } from "../../plugins/runtime-context";
import type { ViewKey } from "../../plugins/view-key";
import type { ViewKind } from "../../types";
import type { ToolbarHeading } from "./heading";
import { calendarToolbarStyles } from "./style";
import { isViewKind, stepLabelsOf, toolbarCopy, viewOptions } from "./view-options";

export type ToolbarSteps = {
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
};

type CalendarToolbarProps = {
  heading: ToolbarHeading;
  view: ViewKey;
  onViewChange: (view: ViewKind) => void;
  steps: ToolbarSteps;
  views: ViewKind[];
};

type ViewToggleProps = Pick<CalendarToolbarProps, "view" | "onViewChange" | "views">;

const styles = calendarToolbarStyles();

function ViewToggle({ view, onViewChange, views }: ViewToggleProps) {
  const runtime = use(PluginRuntimeContext);
  const builtIn = viewOptions.filter((option) => views.includes(option.view));
  const options = [...builtIn.map((option) => ({ ...option, key: option.view })), ...runtime.views];
  const selectView = (values: unknown[]) => {
    const [next] = values;
    const plugin = runtime.views.find((option) => option.key === next);
    if (isViewKind(next)) {
      onViewChange(next);
    }
    if (plugin !== undefined) {
      runtime.onPluginView(plugin.key);
    }
  };

  return (
    <ToggleGroup aria-label={toolbarCopy.viewGroup} onValueChange={selectView} value={[view]}>
      {options.map((option) => (
        <Tooltip key={option.key}>
          <TooltipTrigger render={<ToggleGroupItem aria-label={option.label} value={option.key} />}>
            <option.icon aria-hidden="true" className={styles.icon()} />
            <span className={styles.fullLabel()}>{option.label}</span>
          </TooltipTrigger>
          <TooltipPopup>{option.label}</TooltipPopup>
        </Tooltip>
      ))}
    </ToggleGroup>
  );
}

function CalendarToolbar({ heading, view, onViewChange, steps, views }: CalendarToolbarProps) {
  const labels = stepLabelsOf(view);
  const runtime = use(PluginRuntimeContext);

  return (
    <div className={styles.root()} data-slot="calendar-toolbar">
      <div className={styles.heading()}>
        <h2 className={styles.title()}>{heading.title}</h2>
        <span className={styles.subtitle()}>{heading.subtitle}</span>
      </div>
      <div className={styles.stepper()}>
        <Button aria-label={labels.previous} onClick={steps.onPrevious} size="icon-sm" variant="outline">
          <AltArrowLeftIcon aria-hidden="true" className={styles.arrow()} />
        </Button>
        <Button onClick={steps.onToday} size="sm" variant="outline">
          {toolbarCopy.today}
        </Button>
        <Button aria-label={labels.next} onClick={steps.onNext} size="icon-sm" variant="outline">
          <AltArrowRightIcon aria-hidden="true" className={styles.arrow()} />
        </Button>
      </div>
      {runtime.renderToolbar()}
      <ViewToggle onViewChange={onViewChange} view={view} views={views} />
    </div>
  );
}

export { CalendarToolbar };
