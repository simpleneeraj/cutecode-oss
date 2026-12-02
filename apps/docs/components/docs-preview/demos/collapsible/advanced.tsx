import { Button } from "@cutecode/ui/components/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";

export function CollapsibleAdvanced() {
  return (
    <div className="flex flex-col gap-4">
      <Field>
        <FieldLabel>File name</FieldLabel>
        <Input defaultValue="greet.ts" type="text" />
      </Field>
      <Collapsible className="flex flex-col items-start gap-4">
        <CollapsibleTrigger
          className="data-panel-open:[&_svg]:rotate-180"
          render={<Button size="sm" variant="plain" />}
        >
          Advanced options
          <AltArrowDownIcon aria-hidden="true" className="transition-transform motion-reduce:transition-none" />
        </CollapsibleTrigger>
        <CollapsiblePanel className="-mx-1">
          <Field className="p-1">
            <FieldLabel>Tab width</FieldLabel>
            <Input defaultValue="2" type="number" />
          </Field>
        </CollapsiblePanel>
      </Collapsible>
    </div>
  );
}
