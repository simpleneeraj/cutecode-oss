"use client";

import {
  ListGroup,
  ListGroupFooter,
  ListGroupHeader,
  ListGroupRow,
  ListGroupRows,
  ListGroupTitle,
} from "@cutecode/ui/tactile/list-group";
import type { Icon } from "@solar-icons/react/lib/types";
import { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up";
import { BookIcon } from "@solar-icons/react/linear/book";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { DocumentTextIcon } from "@solar-icons/react/linear/document-text";

type Resource = {
  title: string;
  subtitle: string;
  href: string;
  icon: Icon;
};

const resources: Resource[] = [
  { title: "Documentation", subtitle: "base-ui.com", href: "https://base-ui.com", icon: BookIcon },
  {
    title: "Release notes",
    subtitle: "What changed in each version",
    href: "https://github.com/mui/base-ui/releases",
    icon: DocumentTextIcon,
  },
  {
    title: "Report an issue",
    subtitle: "Opens GitHub issues",
    href: "https://github.com/mui/base-ui/issues",
    icon: ChatRoundDotsIcon,
  },
];

export function ListGroupResources() {
  return (
    <ListGroup>
      <ListGroupHeader>Help</ListGroupHeader>
      <ListGroupRows>
        {resources.map((resource) => (
          <ListGroupRow
            icon={resource.icon}
            key={resource.href}
            render={<a href={resource.href} rel="noreferrer" target="_blank" />}
          >
            <ListGroupTitle subtitle={resource.subtitle}>
              {resource.title}
              <span className="sr-only"> (opens in a new tab)</span>
            </ListGroupTitle>
            <ArrowRightUpIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          </ListGroupRow>
        ))}
      </ListGroupRows>
      <ListGroupFooter>Links open in a new tab.</ListGroupFooter>
    </ListGroup>
  );
}
