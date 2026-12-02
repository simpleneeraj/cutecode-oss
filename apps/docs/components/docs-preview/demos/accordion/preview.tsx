import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@cutecode/ui/components/accordion";

export function AccordionPreview() {
  return (
    <Accordion defaultValue={["share"]}>
      <AccordionItem value="share">
        <AccordionTrigger>How do I share a snippet?</AccordionTrigger>
        <AccordionPanel>Copy the link from the Share menu. Anyone with it can view the snippet.</AccordionPanel>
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
