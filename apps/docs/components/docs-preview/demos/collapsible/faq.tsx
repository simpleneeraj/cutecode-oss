import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@cutecode/ui/components/collapsible";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";

const questions = [
  {
    id: "cancel",
    question: "Can I cancel any time?",
    answer: "Yes. Your plan stays active until the end of the billing period, and you won’t be charged again.",
  },
  {
    id: "seats",
    question: "Do I pay for every teammate?",
    answer: "Each person who edits needs a seat. People who only view shared projects are free.",
  },
  {
    id: "export",
    question: "Can I export my projects?",
    answer: "Open Settings, then Export. You get a ZIP file with every project and its history.",
  },
];

export function CollapsibleFaq() {
  return (
    <div className="flex w-full max-w-md min-w-0 flex-col divide-y divide-border">
      {questions.map((item) => (
        <Collapsible className="flex flex-col" key={item.id}>
          <CollapsibleTrigger className="flex min-h-11 w-full items-center justify-between gap-3 rounded-control py-2 text-start font-medium text-foreground outline-none focus-visible:shadow-focus data-panel-open:[&_svg]:rotate-180">
            {item.question}
            <AltArrowDownIcon
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none"
            />
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <p className="pe-7 pb-3 text-sm text-muted-foreground">{item.answer}</p>
          </CollapsiblePanel>
        </Collapsible>
      ))}
    </div>
  );
}
