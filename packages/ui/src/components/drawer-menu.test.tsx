import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  Drawer,
  DrawerBar,
  DrawerMenu,
  DrawerMenuCheckboxItem,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerPosition,
  DrawerSwipeArea,
} from "./drawer";
import { classesOf, slotsIn } from "./markup.test.helpers";

describe("Drawer parts", () => {
  const markup = renderToStaticMarkup(
    <Drawer>
      <DrawerSwipeArea />
      <DrawerBar />
      <DrawerMenu>
        <DrawerMenuGroup>
          <DrawerMenuGroupLabel>Account</DrawerMenuGroupLabel>
          <DrawerMenuItem>Profile</DrawerMenuItem>
          <DrawerMenuSeparator />
          <DrawerMenuCheckboxItem variant="switch">Notifications</DrawerMenuCheckboxItem>
        </DrawerMenuGroup>
        <DrawerMenuRadioGroup>
          <DrawerMenuRadioItem value="light">Light</DrawerMenuRadioItem>
        </DrawerMenuRadioGroup>
      </DrawerMenu>
    </Drawer>,
  );

  it("renders its menu, bar and swipe area slots", () => {
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining([
        "drawer-swipe-area",
        "drawer-bar",
        "drawer-menu",
        "drawer-menu-group",
        "drawer-menu-group-label",
        "drawer-menu-item",
        "drawer-menu-separator",
        "drawer-menu-checkbox-item",
        "drawer-menu-radio-group",
        "drawer-menu-radio-item",
      ]),
    );
  });

  it("renders menu items as plain buttons and hides the bar from screen readers", () => {
    expect(markup).toMatch(/<button[^>]*type="button"[^>]*data-slot="drawer-menu-item"/);
    expect(markup).toMatch(/<div aria-hidden="true"[^>]*data-slot="drawer-bar"/);
  });

  it("draws a vertical bar on a side drawer", () => {
    const bar = renderToStaticMarkup(<DrawerBar position={DrawerPosition.Right} />);
    expect([...classesOf(bar, "drawer-bar")]).toEqual(expect.arrayContaining(["h-12", "w-1", "start-3"]));
  });
});
