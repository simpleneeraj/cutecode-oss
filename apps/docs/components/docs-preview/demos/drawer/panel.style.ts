import { tv } from "tailwind-variants";

export const drawerPanelStyles = tv(
  {
    slots: {
      body: "flex flex-col gap-3 text-density-subheadline",
    },
  },
  { twMerge: false },
);
