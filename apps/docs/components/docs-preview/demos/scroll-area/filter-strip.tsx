"use client";

import { useState } from "react";

import { Button } from "@cutecode/ui/components/button";
import { ScrollArea } from "@cutecode/ui/components/scroll-area";

import { scrollAreaFilterStripStyles } from "./filter-strip.style";

enum Team {
  All = "All teams",
  Design = "Design",
  Engineering = "Engineering",
  Product = "Product",
  Marketing = "Marketing",
  Sales = "Sales",
  Support = "Support",
  Finance = "Finance",
  People = "People",
}

const openRoles: Record<Team, number> = {
  [Team.All]: 42,
  [Team.Design]: 4,
  [Team.Engineering]: 15,
  [Team.Product]: 3,
  [Team.Marketing]: 5,
  [Team.Sales]: 7,
  [Team.Support]: 4,
  [Team.Finance]: 2,
  [Team.People]: 2,
};

const teams = Object.values(Team);

export function ScrollAreaFilterStrip() {
  const styles = scrollAreaFilterStripStyles();
  const [selectedTeam, setSelectedTeam] = useState(Team.All);

  return (
    <div className={styles.frame()}>
      <ScrollArea clampContentMinWidth={false} scrollbarGutter>
        <div aria-label="Filter roles by team" className={styles.strip()} role="group">
          {teams.map((team) => {
            const isSelected = team === selectedTeam;
            return (
              <Button
                aria-pressed={isSelected}
                key={team}
                onClick={() => setSelectedTeam(team)}
                size="sm"
                variant={isSelected ? "filled" : "outline"}
              >
                {team}
              </Button>
            );
          })}
        </div>
      </ScrollArea>
      <p aria-live="polite" className={styles.result()}>
        {openRoles[selectedTeam]} open roles in {selectedTeam.toLowerCase()}
      </p>
    </div>
  );
}
