"use client";

import { SiteToolbar, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";
import { useState } from "react";

enum Section {
  Overview = "overview",
  Projects = "projects",
  Usage = "usage",
}

const sections = [
  { value: Section.Overview, label: "Overview" },
  { value: Section.Projects, label: "Projects" },
  { value: Section.Usage, label: "Usage" },
];

export function SiteToolbarCurrent() {
  const [current, setCurrent] = useState(Section.Projects);

  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/" render={<button type="button" />}>
        Northwind
      </SiteToolbarBrand>
      <SiteToolbarLinks label="Main">
        {sections.map((section) => (
          <SiteToolbarLink
            href={`/${section.value}`}
            isCurrent={section.value === current}
            key={section.value}
            render={<button onClick={() => setCurrent(section.value)} type="button" />}
          >
            {section.label}
          </SiteToolbarLink>
        ))}
      </SiteToolbarLinks>
    </SiteToolbar>
  );
}
