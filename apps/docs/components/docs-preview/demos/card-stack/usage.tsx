import { CardStack } from "@cutecode/ui/tactile/card-stack";

const cards = [
  { id: "one", title: "One", meta: "3 snippets", caption: "Today" },
  { id: "two", title: "Two", meta: "5 snippets", caption: "Yesterday" },
];

export function CardStackUsage() {
  return <CardStack cards={cards} />;
}
