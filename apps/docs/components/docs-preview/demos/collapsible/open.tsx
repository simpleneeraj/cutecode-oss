import { Button } from "@cutecode/ui/components/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";

export function CollapsibleOpen() {
  return (
    <Collapsible className="flex flex-col items-start gap-2" defaultOpen>
      <CollapsibleTrigger className="data-panel-open:[&_svg]:rotate-180" render={<Button variant="gray" />}>
        Release notes
        <AltArrowDownIcon aria-hidden="true" className="transition-transform motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsiblePanel>Snippets now keep their theme when you export them.</CollapsiblePanel>
    </Collapsible>
  );
}
