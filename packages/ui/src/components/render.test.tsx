import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "./accordion";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert";
import { Avatar, AvatarFallback } from "./avatar";
import { Badge } from "./badge";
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
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty";
import { Field, FieldDescription, FieldLabel } from "./field";
import { Form } from "./form";
import { Input } from "./input";
import { Kbd, KbdGroup } from "./kbd";
import { Label } from "./label";
import { RadioGroup } from "./radio-group";
import { Separator } from "./separator";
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
  {
    name: "Avatar",
    element: (
      <Avatar>
        <AvatarFallback>NS</AvatarFallback>
      </Avatar>
    ),
    slots: ["avatar"],
  },
  { name: "Badge", element: <Badge>New</Badge>, slots: ["badge"] },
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
];

function slotsIn(markup: string) {
  return [...markup.matchAll(/data-slot="([a-z-]+)"/g)].map((match) => match[1]);
}

describe("component slots", () => {
  it.each(renderCases)("$name renders its data-slot parts", ({ element, slots }) => {
    const rendered = slotsIn(renderToStaticMarkup(element));
    expect(rendered).toEqual(expect.arrayContaining(slots));
  });
});

describe("Button type", () => {
  it("defaults to a plain button so it never submits a form by accident", () => {
    expect(renderToStaticMarkup(<Button>Save</Button>)).toMatch(/<button[^>]*\stype="button"/);
  });

  it("leaves type to the rendered element", () => {
    expect(renderToStaticMarkup(<Button render={<a href="/docs" />}>Docs</Button>)).not.toContain('type="button"');
  });
});

describe("Spinner", () => {
  it("announces loading to screen readers", () => {
    const markup = renderToStaticMarkup(<Spinner />);
    expect(markup).toContain('role="status"');
    expect(markup).toContain('aria-label="Loading"');
  });
});
