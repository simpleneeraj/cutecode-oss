"use client";

import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@cutecode/ui/components/menu";
import { SiteToolbar, SiteToolbarActions, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";
import { HamburgerMenuIcon } from "@solar-icons/react/linear/hamburger-menu";
import { useState } from "react";

enum Page {
  Features = "features",
  Pricing = "pricing",
  Customers = "customers",
  Changelog = "changelog",
}

const pages = [
  { value: Page.Features, label: "Features" },
  { value: Page.Pricing, label: "Pricing" },
  { value: Page.Customers, label: "Customers" },
  { value: Page.Changelog, label: "Changelog" },
];

export function SiteToolbarMobileMenu() {
  const [current, setCurrent] = useState(Page.Pricing);

  function selectPage(value: unknown) {
    const page = pages.find((item) => item.value === value);
    if (page) {
      setCurrent(page.value);
    }
  }

  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/" render={<button type="button" />}>
        Relay
      </SiteToolbarBrand>
      <SiteToolbarLinks label="Main">
        {pages.map((page) => (
          <SiteToolbarLink
            href={`/${page.value}`}
            isCurrent={page.value === current}
            key={page.value}
            render={<button onClick={() => setCurrent(page.value)} type="button" />}
          >
            {page.label}
          </SiteToolbarLink>
        ))}
      </SiteToolbarLinks>
      <SiteToolbarActions>
        <Button size="sm">Start free trial</Button>
        <Menu>
          <MenuTrigger render={<Button aria-label="Open menu" className="md:hidden" size="icon-sm" variant="ghost" />}>
            <HamburgerMenuIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuPopup align="end" className="w-48">
            <MenuRadioGroup onValueChange={selectPage} value={current}>
              {pages.map((page) => (
                <MenuRadioItem key={page.value} value={page.value}>
                  {page.label}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuPopup>
        </Menu>
      </SiteToolbarActions>
    </SiteToolbar>
  );
}
