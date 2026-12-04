import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Menu, menuClassNames, MenuLinkItem } from "./menu";

describe("MenuLinkItem", () => {
  it("renders a menu link with the menu item classes", () => {
    const markup = renderToStaticMarkup(
      <Menu open>
        <MenuLinkItem href="/docs">Docs</MenuLinkItem>
      </Menu>,
    );
    expect(markup).toMatch(/<a role="menuitem"[^>]*data-slot="menu-link-item"[^>]*href="\/docs"/);
    expect(markup).toContain(menuClassNames.item.split(" [")[0]);
  });
});
