"use client";

import { Card, CardAction, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { ListIcon } from "@solar-icons/react/linear/list";
import { Widget4Icon } from "@solar-icons/react/linear/widget-4";
import { useState } from "react";
import { toggleGroupViewSwitcherStyles } from "./view-switcher.style";

enum ProjectLayout {
  List = "list",
  Grid = "grid",
}

const projects = [
  { name: "Marketing site", updated: "Updated today" },
  { name: "Mobile app", updated: "Updated yesterday" },
  { name: "Billing revamp", updated: "Updated 3 days ago" },
  { name: "Help center", updated: "Updated last week" },
];

function findLayout(values: string[]) {
  return Object.values(ProjectLayout).find((layout) => values.includes(layout));
}

export function ToggleGroupViewSwitcher() {
  const [layout, setLayout] = useState(ProjectLayout.List);
  const styles = toggleGroupViewSwitcherStyles({ layout });

  function changeLayout(values: string[]) {
    const nextLayout = findLayout(values);
    if (!nextLayout) {
      return;
    }
    setLayout(nextLayout);
  }

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Projects</CardTitle>
        <CardAction>
          <ToggleGroup aria-label="Layout" onValueChange={changeLayout} size="sm" value={[layout]}>
            <ToggleGroupItem aria-label="List" value={ProjectLayout.List}>
              <ListIcon aria-hidden="true" />
            </ToggleGroupItem>
            <ToggleGroupItem aria-label="Grid" value={ProjectLayout.Grid}>
              <Widget4Icon aria-hidden="true" />
            </ToggleGroupItem>
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <ul className={styles.projects()}>
          {projects.map((project) => (
            <li className={styles.project()} key={project.name}>
              <span className={styles.name()}>{project.name}</span>
              <span className={styles.updated()}>{project.updated}</span>
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
