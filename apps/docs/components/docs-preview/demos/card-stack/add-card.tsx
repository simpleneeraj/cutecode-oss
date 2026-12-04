"use client";

import { Button } from "@cutecode/ui/components/button";
import { CardStack } from "@cutecode/ui/tactile/card-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { AddCircleIcon } from "@solar-icons/react/linear/add-circle";
import { useState } from "react";

const walletCards = [
  { id: "bakery", title: "Corner Bakery", meta: "$12.50 left", caption: "Gift card", tone: Tone.Gray },
  { id: "books", title: "Paper Lane Books", meta: "$40.00 left", caption: "Gift card", tone: Tone.Accent },
];

const giftCards = [
  { id: "coffee", title: "Daily Grind Coffee", meta: "$25.00 left", caption: "Gift card", tone: Tone.Neutral },
  { id: "cinema", title: "Northside Cinema", meta: "2 tickets left", caption: "Gift card", tone: Tone.Gray },
  { id: "garden", title: "Green Thumb Garden", meta: "$30.00 left", caption: "Gift card", tone: Tone.Neutral },
];

export function CardStackAddCard() {
  const [cards, setCards] = useState(walletCards);
  const nextCard = giftCards.find((card) => !cards.some((walletCard) => walletCard.id === card.id));
  const isWalletFull = nextCard === undefined;

  function addGiftCard() {
    if (nextCard === undefined) {
      return;
    }
    setCards([...cards, nextCard]);
  }

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-4">
      <CardStack cards={cards} />
      <p aria-live="polite" className="text-subheadline text-muted-foreground">
        {cards.length} gift cards in your wallet
      </p>
      <Button disabled={isWalletFull} onClick={addGiftCard} variant="gray">
        <AddCircleIcon aria-hidden="true" />
        Add gift card
      </Button>
    </div>
  );
}
