import { tv } from "tailwind-variants";

export const drawerChatComposerStyles = tv(
  {
    slots: {
      conversation: "flex h-72 min-h-0 flex-col",
      composer: "px-3 pt-2 pb-3",
    },
  },
  { twMerge: false },
);
