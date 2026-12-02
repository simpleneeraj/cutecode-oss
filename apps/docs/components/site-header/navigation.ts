import { navigationLinks } from "./constants";

export type NavigationLink = {
  label: string;
  href: string;
  isCurrent: boolean;
};

function isSectionOf(href: string, pathname: string) {
  const isAnchor = href.includes("#");
  if (isAnchor) {
    return false;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function findCurrentHref(pathname: string) {
  const sections = navigationLinks.filter((link) => isSectionOf(link.href, pathname));
  const deepest = sections.toSorted((first, second) => second.href.length - first.href.length).at(0);
  return deepest?.href;
}

export function readNavigationLinks(pathname: string): NavigationLink[] {
  const currentHref = findCurrentHref(pathname);
  return navigationLinks.map((link) => ({ ...link, isCurrent: link.href === currentHref }));
}
