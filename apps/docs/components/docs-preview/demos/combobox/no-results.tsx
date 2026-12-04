"use client";

import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@cutecode/ui/components/combobox";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { MagnifierCloseIcon } from "@solar-icons/react/linear/magnifier-close";
import { useState } from "react";
import { comboboxNoResultsStyles } from "./no-results.style";

const styles = comboboxNoResultsStyles();

type Project = {
  value: string;
  label: string;
  client: string;
};

const projects: Project[] = [
  { value: "spring-launch", label: "Spring launch", client: "Northwind Coffee" },
  { value: "checkout-redesign", label: "Checkout redesign", client: "Bloom Market" },
  { value: "mobile-app", label: "Mobile app 2.0", client: "Fieldnote" },
  { value: "brand-refresh", label: "Brand refresh", client: "Harbor Bank" },
];

function matchesProject(project: Project, query: string) {
  const search = query.trim().toLowerCase();
  const text = `${project.label} ${project.client}`.toLowerCase();
  return text.includes(search);
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <span className={styles.project()}>
      <span className={styles.name()}>{project.label}</span>
      <span className={styles.client()}>{project.client}</span>
    </span>
  );
}

export function ComboboxNoResults() {
  const [query, setQuery] = useState("");

  return (
    <div className={styles.root()}>
      <Combobox filter={matchesProject} inputValue={query} items={projects} onInputValueChange={setQuery}>
        <ComboboxInput
          aria-label="Move to project"
          placeholder="Checkout redesign"
          showClear
          showTrigger={false}
          startAddon={<MagnifierIcon aria-hidden="true" />}
        />
        <ComboboxPopup>
          <ComboboxEmpty>
            <span className={styles.empty()}>
              <MagnifierCloseIcon aria-hidden="true" className={styles.emptyIcon()} />
              <span className={styles.emptyTitle()}>No projects match “{query.trim()}”.</span>
              <span>Try the client name instead.</span>
            </span>
          </ComboboxEmpty>
          <ComboboxList>
            {(project: Project) => (
              <ComboboxItem key={project.value} value={project}>
                <ProjectRow project={project} />
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </div>
  );
}
