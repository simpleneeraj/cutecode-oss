import { CardStack } from "@cutecode/ui/tactile/card-stack";
import { Tone } from "@cutecode/ui/tactile/tone";

const cards = [
  { id: "neutral", title: "Reading list", meta: "6 links", caption: "Last week", tone: Tone.Neutral },
  { id: "gray", title: "Archive", meta: "24 links", caption: "Last month", tone: Tone.Gray },
  { id: "accent", title: "Favorites", meta: "9 links", caption: "Today", tone: Tone.Accent },
];

export function CardStackTones() {
  return <CardStack cards={cards} />;
}
