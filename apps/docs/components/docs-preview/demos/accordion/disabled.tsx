import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@cutecode/ui/components/accordion";

export function AccordionDisabled() {
  return (
    <Accordion>
      <AccordionItem value="share">
        <AccordionTrigger>How do I share a snippet?</AccordionTrigger>
        <AccordionPanel>Copy the link from the Share menu.</AccordionPanel>
      </AccordionItem>
      <AccordionItem disabled value="team">
        <AccordionTrigger>Team sharing</AccordionTrigger>
        <AccordionPanel>Available on the Pro plan.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
