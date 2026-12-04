"use client";

import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@cutecode/ui/components/accordion";
import { Button } from "@cutecode/ui/components/button";
import { useState } from "react";
import { accordionReleaseNotesStyles } from "./release-notes.style";

const releases = [
  {
    version: "2.4",
    date: "Dec 2",
    changes: ["Export a snippet as a transparent PNG.", "Line numbers can start at any number."],
  },
  {
    version: "2.3",
    date: "Nov 18",
    changes: ["New Midnight and Paper themes.", "Faster image export on long files."],
  },
  {
    version: "2.2",
    date: "Nov 4",
    changes: ["Share links now show a preview card.", "Fixed tabs that rendered as two spaces."],
  },
];

const allVersions = releases.map((release) => release.version);

const styles = accordionReleaseNotesStyles();

export function AccordionReleaseNotes() {
  const [openVersions, setOpenVersions] = useState<string[]>([allVersions[0]]);
  const isAllOpen = openVersions.length === allVersions.length;

  function toggleAll() {
    setOpenVersions(isAllOpen ? [] : allVersions);
  }

  return (
    <section className={styles.section()}>
      <div className={styles.header()}>
        <h3 className={styles.heading()}>Release notes</h3>
        <Button onClick={toggleAll} size="sm" variant="ghost">
          {isAllOpen ? "Collapse all" : "Expand all"}
        </Button>
      </div>
      <Accordion multiple onValueChange={setOpenVersions} value={openVersions}>
        {releases.map((release) => (
          <AccordionItem key={release.version} value={release.version}>
            <AccordionTrigger>
              <span className={styles.title()}>
                Version {release.version}
                <span className={styles.date()}>{release.date}</span>
              </span>
            </AccordionTrigger>
            <AccordionPanel>
              <ul className={styles.changes()}>
                {release.changes.map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
