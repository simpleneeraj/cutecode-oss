import { CardStack } from "@cutecode/ui/tactile/card-stack";

const cards = [
  { id: "recipes", title: "Recipes", meta: "14 saved", caption: "Yesterday" },
  { id: "trips", title: "Trips", meta: "3 saved", caption: "Today" },
];

export function CardStackUsage() {
  return <CardStack cards={cards} />;
}
