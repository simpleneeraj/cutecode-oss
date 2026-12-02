import { Button } from "@cutecode/ui/components/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";

export function CollapsibleThumbnail() {
  return (
    <Collapsible className="flex flex-col items-start gap-2" defaultOpen>
      <CollapsibleTrigger className="[&_svg]:rotate-180" render={<Button variant="gray" />}>
        Recovery codes
        <AltArrowDownIcon aria-hidden="true" />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <ul>
          <li>4f7k-2m9q</li>
          <li>8x3p-6w1z</li>
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  );
}
