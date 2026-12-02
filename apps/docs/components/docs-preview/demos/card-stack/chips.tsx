import { CardStack } from "@cutecode/ui/tactile/card-stack";

const cards = [
  { id: "forms", title: "Forms", meta: "7 snippets", caption: "Yesterday", chips: ["React", "Zod"] },
  { id: "hooks", title: "Hooks", meta: "11 snippets", caption: "Today", chips: ["React", "State", "Effects"] },
];

export function CardStackChips() {
  return <CardStack cards={cards} />;
}
