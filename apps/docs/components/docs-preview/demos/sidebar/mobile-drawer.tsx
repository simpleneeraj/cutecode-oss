"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@cutecode/ui/components/sidebar";
import { Fragment, useState } from "react";

const articles = ["Getting started", "Billing and invoices", "Team roles", "Integrations", "Security and sign in"];

type SelectProps = {
  current: string;
  onSelect: (name: string) => void;
};

function ArticleMenu({ current, onSelect }: SelectProps) {
  const { setOpenMobile } = useSidebar();
  const [query, setQuery] = useState("");
  const matches = articles.filter((article) => article.toLowerCase().includes(query.trim().toLowerCase()));

  function selectArticle(article: string) {
    onSelect(article);
    setOpenMobile(false);
  }

  return (
    <Fragment>
      <SidebarHeader>
        <SidebarInput
          aria-label="Search help articles"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search help…"
          type="search"
          value={query}
        />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {matches.length === 0 && (
            <p className="px-2 text-density-subheadline text-muted-foreground">No articles match that search.</p>
          )}
          <SidebarMenu>
            {matches.map((article) => (
              <SidebarMenuItem key={article}>
                <SidebarMenuButton isActive={current === article} onClick={() => selectArticle(article)}>
                  <span>{article}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Fragment>
  );
}

export function SidebarMobileDrawer() {
  const [current, setCurrent] = useState("Getting started");

  return (
    <div className="h-80 w-full max-w-2xl overflow-hidden rounded-density-surface edge">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar>
          <ArticleMenu current={current} onSelect={setCurrent} />
        </Sidebar>
        <SidebarInset>
          <header className="flex min-w-0 items-center gap-2 border-b p-2">
            <SidebarTrigger />
            <span className="truncate text-density-body font-medium">{current}</span>
          </header>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
