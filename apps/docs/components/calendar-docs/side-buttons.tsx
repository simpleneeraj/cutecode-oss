import type { SideButton } from "./example-id";
import { sideButtonStyles } from "./style";

type SideButtonsProps = {
  buttons: SideButton[];
};

export function SideButtons({ buttons }: SideButtonsProps) {
  return buttons.map((position) => (
    <span aria-hidden="true" className={sideButtonStyles({ position })} key={position} />
  ));
}
