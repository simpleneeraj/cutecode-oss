import { PocketCard } from "@cutecode/ui/tactile/pocket-card";
import { Tone } from "@cutecode/ui/tactile/tone";

import { pocketCardLearningPathsStyles } from "./learning-paths.style";

const learningPaths = [
  {
    title: "Learn React",
    meta: "Components, state and effects",
    chips: ["Guide"],
    caption: "react.dev",
    href: "https://react.dev/learn",
    tone: Tone.Accent,
  },
  {
    title: "React reference",
    meta: "Every hook and API",
    chips: ["Reference"],
    caption: "react.dev",
    href: "https://react.dev/reference/react",
    tone: Tone.Neutral,
  },
  {
    title: "Tailwind CSS",
    meta: "Utility classes and theme",
    chips: ["Docs"],
    caption: "tailwindcss.com",
    href: "https://tailwindcss.com/docs",
    tone: Tone.Gray,
  },
];

const styles = pocketCardLearningPathsStyles();

export function PocketCardLearningPaths() {
  return (
    <div className={styles.root()}>
      {learningPaths.map(({ title, meta, chips, caption, href, tone }) => (
        <a className={styles.link()} href={href} key={href} rel="noreferrer" target="_blank">
          <PocketCard caption={caption} chips={chips} meta={meta} title={title} tone={tone} />
          <span className={styles.hint()}>Opens in a new tab</span>
        </a>
      ))}
    </div>
  );
}
