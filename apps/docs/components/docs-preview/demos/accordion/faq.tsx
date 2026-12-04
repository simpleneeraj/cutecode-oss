import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@cutecode/ui/components/accordion";
import { accordionFaqStyles } from "./faq.style";

const questions = [
  {
    value: "price",
    question: "How much does Pro cost?",
    answer: "$6 a month, or $48 a year when you pay yearly.",
  },
  {
    value: "switch",
    question: "Can I switch from monthly to yearly?",
    answer: "Yes. Change it in Billing. The new price starts on your next renewal.",
  },
  {
    value: "cancel",
    question: "Can I cancel at any time?",
    answer: "Yes. Cancel in Billing and Pro stays on until the end of the period you paid for.",
  },
  {
    value: "snippets",
    question: "What happens to my snippets if I cancel?",
    answer: "They stay in your account, and you can still open and export them.",
  },
];

const styles = accordionFaqStyles();

export function AccordionFaq() {
  return (
    <section className={styles.section()}>
      <h3 className={styles.heading()}>Pricing questions</h3>
      <Accordion hiddenUntilFound>
        {questions.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionPanel>{item.answer}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
