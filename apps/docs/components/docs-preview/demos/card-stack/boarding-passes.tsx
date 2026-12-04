import { CardStack } from "@cutecode/ui/tactile/card-stack";
import { Tone } from "@cutecode/ui/tactile/tone";

const cards = [
  { id: "return", title: "JFK to SFO", meta: "Fri, Dec 18, seat 22C", caption: "Boards 6:15 PM", tone: Tone.Gray },
  { id: "connection", title: "ORD to JFK", meta: "Mon, Dec 14, seat 9F", caption: "Boards 1:05 PM", tone: Tone.Neutral },
  {
    id: "outbound",
    title: "SFO to ORD",
    meta: "Mon, Dec 14, seat 14A",
    caption: "Boards 7:40 AM",
    tone: Tone.Accent,
    chips: ["Gate B12", "Group 2"],
  },
];

export function CardStackBoardingPasses() {
  return <CardStack cards={cards} />;
}
