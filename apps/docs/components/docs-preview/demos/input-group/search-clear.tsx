"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@cutecode/ui/components/input-group";
import { CloseCircleIcon } from "@solar-icons/react/linear/close-circle";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useRef, useState } from "react";
import { inputGroupSearchClearStyles } from "./search-clear.style";

const styles = inputGroupSearchClearStyles();

const clearButtonMotion = {
  initial: { scale: 0.6 },
  animate: { scale: 1 },
  exit: { scale: 0.6 },
};

const projects = ["Launch plan", "Brand refresh", "Pricing page", "Onboarding emails", "Mobile app beta"];

function ProjectResults({ query }: { query: string }) {
  const matches = projects.filter((project) => project.toLowerCase().includes(query.trim().toLowerCase()));

  if (matches.length === 0) {
    return <p className={styles.empty()}>No projects match “{query}”.</p>;
  }

  return (
    <ul className={styles.list()}>
      {matches.map((project) => (
        <li className={styles.project()} key={project}>
          {project}
        </li>
      ))}
    </ul>
  );
}

export function InputGroupSearchClear() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const hasQuery = query.length > 0;

  function clearSearch() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <div className={styles.panel()}>
      <MotionConfig reducedMotion="user">
        <InputGroup>
          <InputGroupAddon>
            <MagnifierIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search projects"
            onValueChange={setQuery}
            placeholder="Search projects"
            ref={inputRef}
            type="search"
            value={query}
          />
          <AnimatePresence initial={false}>
            {hasQuery && (
              <InputGroupAddon align="inline-end" key="clear" render={<motion.div {...clearButtonMotion} />}>
                <InputGroupButton aria-label="Clear search" onClick={clearSearch}>
                  <CloseCircleIcon aria-hidden="true" />
                </InputGroupButton>
              </InputGroupAddon>
            )}
          </AnimatePresence>
        </InputGroup>
      </MotionConfig>
      <ProjectResults query={query} />
    </div>
  );
}
