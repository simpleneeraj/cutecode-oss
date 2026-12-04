import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "./accordion";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert";
import { Autocomplete, AutocompleteInput } from "./autocomplete";
import { Badge } from "./badge";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";
import { Button } from "./button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardFrame,
  CardFrameFooter,
  CardFrameHeader,
  CardHeader,
  CardPanel,
  CardTitle,
} from "./card";
import { Checkbox } from "./checkbox";
import { ContextMenu, ContextMenuTrigger } from "./context-menu";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty";
import { Field, FieldDescription, FieldLabel } from "./field";
import { Fieldset, FieldsetLegend } from "./fieldset";
import { Form } from "./form";
import { Input } from "./input";
import { Kbd, KbdGroup } from "./kbd";
import { Label } from "./label";
import { slotsIn } from "./markup.test.helpers";
import { PreviewCard, PreviewCardTrigger } from "./preview-card";
import { RadioGroup } from "./radio-group";
import { Separator } from "./separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "./sidebar";
import { Skeleton } from "./skeleton";
import { Spinner } from "./spinner";
import { Switch } from "./switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./tabs";
import { Textarea } from "./textarea";
import { Toggle } from "./toggle";
import { ToggleGroup } from "./toggle-group";
import { Toolbar, ToolbarButton, ToolbarGroup } from "./toolbar";

type RenderCase = {
  name: string;
  element: ReactElement;
  slots: string[];
};

const renderCases: RenderCase[] = [
  {
    name: "Accordion",
    element: (
      <Accordion>
        <AccordionItem value="first">
          <AccordionTrigger>Title</AccordionTrigger>
          <AccordionPanel>Body</AccordionPanel>
        </AccordionItem>
      </Accordion>
    ),
    slots: ["accordion", "accordion-item", "accordion-trigger", "accordion-indicator"],
  },
  {
    name: "Alert",
    element: (
      <Alert>
        <AlertTitle>Title</AlertTitle>
        <AlertDescription>Body</AlertDescription>
        <AlertAction>Action</AlertAction>
      </Alert>
    ),
    slots: ["alert", "alert-title", "alert-description", "alert-action"],
  },
  { name: "Badge", element: <Badge>New</Badge>, slots: ["badge"] },
  {
    name: "Breadcrumb",
    element: (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    slots: [
      "breadcrumb",
      "breadcrumb-list",
      "breadcrumb-item",
      "breadcrumb-link",
      "breadcrumb-separator",
      "breadcrumb-ellipsis",
      "breadcrumb-page",
    ],
  },
  { name: "Button", element: <Button>Save</Button>, slots: ["button"] },
  {
    name: "Card",
    element: (
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Body</CardDescription>
          <CardAction>Action</CardAction>
        </CardHeader>
        <CardPanel>Panel</CardPanel>
        <CardFooter>Footer</CardFooter>
      </Card>
    ),
    slots: ["card", "card-header", "card-title", "card-description", "card-action", "card-panel", "card-footer"],
  },
  {
    name: "CardFrame",
    element: (
      <CardFrame>
        <CardFrameHeader>Header</CardFrameHeader>
        <Card>Card</Card>
        <CardFrameFooter>Footer</CardFrameFooter>
      </CardFrame>
    ),
    slots: ["card-frame", "card-frame-header", "card", "card-frame-footer"],
  },
  { name: "Checkbox", element: <Checkbox aria-label="Accept" />, slots: ["checkbox"] },
  {
    name: "Empty",
    element: (
      <Empty>
        <EmptyHeader>
          <EmptyMedia>Icon</EmptyMedia>
          <EmptyTitle>Title</EmptyTitle>
          <EmptyDescription>Body</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>Action</EmptyContent>
      </Empty>
    ),
    slots: ["empty", "empty-header", "empty-media", "empty-title", "empty-description", "empty-content"],
  },
  {
    name: "Field",
    element: (
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input aria-label="Name" />
        <FieldDescription>Your full name.</FieldDescription>
      </Field>
    ),
    slots: ["field", "field-label", "input-control", "input", "field-description"],
  },
  {
    name: "Fieldset",
    element: (
      <Fieldset>
        <FieldsetLegend>Billing</FieldsetLegend>
      </Fieldset>
    ),
    slots: ["fieldset", "fieldset-legend"],
  },
  { name: "Form", element: <Form>Fields</Form>, slots: ["form"] },
  {
    name: "Kbd",
    element: (
      <KbdGroup>
        <Kbd>Cmd</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    ),
    slots: ["kbd-group", "kbd"],
  },
  { name: "Label", element: <Label>Name</Label>, slots: ["label"] },
  { name: "RadioGroup", element: <RadioGroup aria-label="Plan" />, slots: ["radio-group"] },
  { name: "Separator", element: <Separator />, slots: ["separator"] },
  { name: "Skeleton", element: <Skeleton />, slots: ["skeleton"] },
  { name: "Spinner", element: <Spinner />, slots: ["spinner"] },
  { name: "Switch", element: <Switch aria-label="Sync" />, slots: ["switch", "switch-thumb"] },
  {
    name: "Table",
    element: (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Ada</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
    slots: ["table-container", "table", "table-header", "table-row", "table-head", "table-body", "table-cell"],
  },
  {
    name: "Tabs",
    element: (
      <Tabs defaultValue="first">
        <TabsList>
          <TabsTab value="first">First</TabsTab>
        </TabsList>
        <TabsPanel value="first">Body</TabsPanel>
      </Tabs>
    ),
    slots: ["tabs", "tabs-list", "tabs-tab"],
  },
  {
    name: "AutocompleteInput",
    element: (
      <Autocomplete items={["Apple"]}>
        <AutocompleteInput aria-label="Fruit" showTrigger startAddon="S" />
      </Autocomplete>
    ),
    slots: [
      "input-group",
      "autocomplete-start-addon",
      "autocomplete-input",
      "input-group-addon",
      "autocomplete-trigger",
    ],
  },
  { name: "Textarea", element: <Textarea aria-label="Notes" />, slots: ["textarea-control", "textarea"] },
  { name: "Toggle", element: <Toggle aria-label="Bold">B</Toggle>, slots: ["toggle"] },
  { name: "ToggleGroup", element: <ToggleGroup aria-label="Style" />, slots: ["toggle-group"] },
  {
    name: "Toolbar",
    element: (
      <Toolbar>
        <ToolbarGroup>
          <ToolbarButton>Bold</ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
    ),
    slots: ["toolbar", "toolbar-group", "toolbar-button"],
  },
  {
    name: "ContextMenu",
    element: (
      <ContextMenu>
        <ContextMenuTrigger>Area</ContextMenuTrigger>
      </ContextMenu>
    ),
    slots: ["context-menu-trigger"],
  },
  {
    name: "PreviewCard",
    element: (
      <PreviewCard>
        <PreviewCardTrigger href="#">Profile</PreviewCardTrigger>
      </PreviewCard>
    ),
    slots: ["preview-card-trigger"],
  },
  {
    name: "Sidebar",
    element: (
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>Acme</SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>Inbox</SidebarMenuButton>
                  <SidebarMenuBadge>4</SidebarMenuBadge>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>Settings</SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <SidebarTrigger />
        </SidebarInset>
      </SidebarProvider>
    ),
    slots: [
      "sidebar-wrapper",
      "sidebar",
      "sidebar-inner",
      "sidebar-header",
      "sidebar-content",
      "sidebar-group",
      "sidebar-group-label",
      "sidebar-menu",
      "sidebar-menu-item",
      "sidebar-menu-button",
      "sidebar-menu-badge",
      "sidebar-footer",
      "sidebar-inset",
      "sidebar-trigger",
    ],
  },
];

describe("component slots", () => {
  it.each(renderCases)("$name renders its data-slot parts", ({ element, slots }) => {
    const rendered = slotsIn(renderToStaticMarkup(element));
    expect(rendered).toEqual(expect.arrayContaining(slots));
  });
});
