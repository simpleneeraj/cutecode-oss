import { CardStack } from "@cutecode/ui/tactile/card-stack";
import { Tone } from "@cutecode/ui/tactile/tone";

const cards = [
  { id: "travel", title: "Travel card", meta: "Visa ending 8812", caption: "Expires 09/28", tone: Tone.Gray },
  {
    id: "business",
    title: "Business card",
    meta: "Mastercard ending 3047",
    caption: "Expires 02/27",
    tone: Tone.Neutral,
    chips: ["Team"],
  },
  {
    id: "personal",
    title: "Personal card",
    meta: "Visa ending 4242",
    caption: "Expires 11/29",
    tone: Tone.Accent,
    chips: ["Default", "Debit"],
  },
];

export function CardStackWallet() {
  return <CardStack cards={cards} />;
}
