"use client";

import type * as PageTree from "fumadocs-core/page-tree";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { Container } from "fumadocs-ui/layouts/docs/slots/container";
import { type ComponentProps, createContext, Fragment, type ReactNode, use } from "react";
import { baseOptions, docsLinks } from "@/lib/layout.shared";

type DocsShellProps = {
  tree: PageTree.Root;
  header: ReactNode;
  children: ReactNode;
};

const DocsHeaderContext = createContext<ReactNode>(null);

function DocsContainer(props: ComponentProps<"div">) {
  const header = use(DocsHeaderContext);

  return (
    <Fragment>
      {header}
      <Container {...props} />
    </Fragment>
  );
}

function HiddenNavTitle() {
  return null;
}

export function DocsShell({ tree, header, children }: DocsShellProps) {
  return (
    <DocsHeaderContext value={header}>
      <DocsLayout
        {...baseOptions()}
        links={docsLinks}
        nav={{ enabled: false }}
        sidebar={{ collapsible: false }}
        slots={{ container: DocsContainer, navTitle: HiddenNavTitle }}
        tree={tree}
      >
        {children}
      </DocsLayout>
    </DocsHeaderContext>
  );
}
