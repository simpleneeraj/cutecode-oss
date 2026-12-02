import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@cutecode/ui/components/accordion";

export function AccordionMultiple() {
  return (
    <Accordion defaultValue={["share", "export"]} multiple>
      <AccordionItem value="share">
        <AccordionTrigger>How do I share a snippet?</AccordionTrigger>
        <AccordionPanel>Copy the link from the Share menu.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="export">
        <AccordionTrigger>Can I export an image?</AccordionTrigger>
        <AccordionPanel>Yes. Pick Export and choose a size.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="delete">
        <AccordionTrigger>Can I delete a snippet?</AccordionTrigger>
        <AccordionPanel>Yes. Deleting removes it for good.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
