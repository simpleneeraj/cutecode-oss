import { CardStack } from "@cutecode/ui/tactile/card-stack";
import { Tone } from "@cutecode/ui/tactile/tone";

const cards = [
  { id: "backend", title: "Backend", meta: "8 snippets", caption: "Last week", tone: Tone.Neutral },
  { id: "design", title: "Design", meta: "5 snippets", caption: "Yesterday", tone: Tone.Gray },
  { id: "frontend", title: "Frontend", meta: "12 snippets", caption: "Today", tone: Tone.Accent, chips: ["React"] },
];

export function CardStackThumbnail() {
  return <CardStack cards={cards} />;
}
