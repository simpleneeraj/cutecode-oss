import { Button } from "@cutecode/ui/components/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";

export function CollapsiblePreview() {
  return (
    <Collapsible className="flex flex-col items-start gap-2">
      <CollapsibleTrigger className="data-panel-open:[&_svg]:rotate-180" render={<Button variant="gray" />}>
        Recovery codes
        <AltArrowDownIcon aria-hidden="true" className="transition-transform motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <ul>
          <li>4f7k-2m9q</li>
          <li>8x3p-6w1z</li>
          <li>5n2j-9r4t</li>
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}
