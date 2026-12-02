import { PocketCard } from "@cutecode/ui/tactile/pocket-card";
import { Tone } from "@cutecode/ui/tactile/tone";

export function PocketCardThumbnail() {
  return (
    <PocketCard
      caption="Updated today"
      chips={["React", "Hooks"]}
      meta="12 snippets"
      title="Frontend"
      tone={Tone.Accent}
    />
  );
}
