"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@cutecode/ui/components/empty";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@cutecode/ui/components/input-group";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { useRef, useState } from "react";

const projects = ["Billing portal", "Marketing site", "Mobile app", "Design system", "Status page"];

function findProjects(query: string) {
  const search = query.trim().toLowerCase();
  return projects.filter((project) => project.toLowerCase().includes(search));
}

function NoProjectsFound({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <Empty className="py-8 md:py-8">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <MagnifierIcon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>No projects found</EmptyTitle>
        <EmptyDescription className="break-words">
          Nothing matches “{query}”. Check the spelling or try another name.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onClear} variant="gray">
          Clear search
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export function EmptySearch() {
  const [query, setQuery] = useState("Checkout");
  const matches = findProjects(query);
  const hasMatches = matches.length > 0;
  const searchInputRef = useRef<HTMLInputElement>(null);

  function clearSearch() {
    setQuery("");
    searchInputRef.current?.focus();
  }

  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-4">
      <InputGroup>
        <InputGroupAddon>
          <MagnifierIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Search projects"
          onValueChange={setQuery}
          placeholder="Marketing site"
          ref={searchInputRef}
          type="search"
          value={query}
        />
      </InputGroup>
      {hasMatches ? (
        <ul className="flex min-w-0 flex-col gap-3 px-1 text-sm">
          {matches.map((project) => (
            <li className="truncate" key={project}>
              {project}
            </li>
          ))}
        </ul>
      ) : (
        <NoProjectsFound onClear={clearSearch} query={query} />
      )}
    </div>
  );
}
