import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "./accordion";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert";
import { Autocomplete, AutocompleteInput } from "./autocomplete";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "./avatar";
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
import {
  ChatConversation,
  ChatDeliveryIndicator,
  ChatDeliveryStatus,
  ChatMessage,
  ChatSide,
  ChatTypingIndicator,
  useChatScroll,
} from "./chat";
import { Checkbox } from "./checkbox";
import { CheckboxGroup } from "./checkbox-group";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "./collapsible";
import { Combobox, ComboboxInput } from "./combobox";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList, CommandPanel } from "./command";
import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "./composer";
import { ContextMenu, ContextMenuTrigger } from "./context-menu";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty";
import { Field, FieldDescription, FieldLabel } from "./field";
import { Fieldset, FieldsetLegend } from "./fieldset";
import { Form } from "./form";
import { Frame, FrameDescription, FrameFooter, FrameHeader, FramePanel, FrameTitle } from "./frame";
import { frameClassNames } from "./frame-classes";
import { Input } from "./input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group";
import { Kbd, KbdGroup } from "./kbd";
import { Label } from "./label";
import { Meter } from "./meter";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "./number-field";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";
import { PreviewCard, PreviewCardTrigger } from "./preview-card";
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "./progress";
import { RadioGroup } from "./radio-group";
import { SegmentedControl, SegmentedControlItem } from "./segmented-control";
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
import { Slider, SliderValue } from "./slider";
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
    name: "Collapsible",
    element: (
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsiblePanel>Body</CollapsiblePanel>
      </Collapsible>
    ),
    slots: ["collapsible", "collapsible-trigger", "collapsible-panel"],
  },
  { name: "CheckboxGroup", element: <CheckboxGroup aria-label="Toppings" />, slots: ["checkbox-group"] },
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
    name: "Frame",
    element: (
      <Frame>
        <FrameHeader>
          <FrameTitle>Title</FrameTitle>
          <FrameDescription>Body</FrameDescription>
        </FrameHeader>
        <FramePanel>Panel</FramePanel>
        <FrameFooter>Footer</FrameFooter>
      </Frame>
    ),
    slots: ["frame", "frame-header", "frame-title", "frame-description", "frame-panel", "frame-footer"],
  },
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
  {
    name: "NumberField",
    element: (
      <NumberField defaultValue={2}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput aria-label="Quantity" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    ),
    slots: [
      "number-field",
      "number-field-group",
      "number-field-decrement",
      "number-field-input",
      "number-field-increment",
    ],
  },
  {
    name: "Progress",
    element: (
      <Progress value={40}>
        <ProgressLabel>Upload</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    ),
    slots: ["progress", "progress-label", "progress-value", "progress-track", "progress-indicator"],
  },
  { name: "RadioGroup", element: <RadioGroup aria-label="Plan" />, slots: ["radio-group"] },
  { name: "Separator", element: <Separator />, slots: ["separator"] },
  { name: "Skeleton", element: <Skeleton />, slots: ["skeleton"] },
  {
    name: "Slider",
    element: (
      <Slider defaultValue={[20, 60]}>
        <SliderValue />
      </Slider>
    ),
    slots: ["slider", "slider-value", "slider-control", "slider-track", "slider-indicator", "slider-thumb"],
  },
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
    name: "InputGroup",
    element: (
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Website" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton aria-label="Copy">C</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    ),
    slots: ["input-group", "input-group-addon", "input-group-text", "input-control", "input", "input-group-button"],
  },
  {
    name: "InputGroupTextarea",
    element: (
      <InputGroup>
        <InputGroupTextarea aria-label="Message" />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 of 280</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    ),
    slots: ["input-group", "textarea-control", "textarea", "input-group-addon", "input-group-text"],
  },
  {
    name: "ComboboxInput",
    element: (
      <Combobox items={["Apple"]}>
        <ComboboxInput aria-label="Fruit" showClear startAddon="S" />
      </Combobox>
    ),
    slots: ["input-group", "combobox-start-addon", "combobox-input", "input-group-addon", "combobox-trigger"],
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
  {
    name: "SegmentedControl",
    element: (
      <SegmentedControl aria-label="Billing period" defaultValue="monthly">
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
      </SegmentedControl>
    ),
    slots: ["segmented-control", "segmented-control-item", "segment-thumb"],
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
    name: "Pagination",
    element: (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    ),
    slots: ["pagination", "pagination-content", "pagination-item", "pagination-link", "pagination-ellipsis"],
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

function classesOf(markup: string, slot: string) {
  const match = markup.match(new RegExp(`class="([^"]*)" data-slot="${slot}"`));
  return new Set(match?.[1].split(" "));
}

function expectClasses(markup: string, slot: string, classNames: string) {
  expect([...classesOf(markup, slot)]).toEqual(expect.arrayContaining(classNames.split(" ")));
}

describe("Frame", () => {
  it("shares its tray, panel, header and footer classes with CardFrame and Card", () => {
    const frame = renderToStaticMarkup(
      <Frame>
        <FrameHeader>Header</FrameHeader>
        <FramePanel>Panel</FramePanel>
        <FrameFooter>Footer</FrameFooter>
      </Frame>,
    );
    const cardFrame = renderToStaticMarkup(
      <CardFrame>
        <CardFrameHeader>Header</CardFrameHeader>
        <Card>Card</Card>
        <CardFrameFooter>Footer</CardFrameFooter>
      </CardFrame>,
    );

    expectClasses(frame, "frame", frameClassNames.tray);
    expectClasses(cardFrame, "card-frame", frameClassNames.tray);
    expectClasses(frame, "frame-panel", frameClassNames.panel);
    expectClasses(cardFrame, "card", frameClassNames.panel);
    expectClasses(frame, "frame-header", frameClassNames.header);
    expectClasses(cardFrame, "card-frame-header", frameClassNames.header);
    expectClasses(frame, "frame-footer", frameClassNames.footer);
    expectClasses(cardFrame, "card-frame-footer", frameClassNames.footer);
  });
});

describe("Collapsible", () => {
  function renderCollapsible(open: boolean) {
    return renderToStaticMarkup(
      <Collapsible open={open}>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsiblePanel>Hidden body</CollapsiblePanel>
      </Collapsible>,
    );
  }

  it("shows the panel and marks the trigger expanded when open", () => {
    const markup = renderCollapsible(true);
    expect(markup).toContain('aria-expanded="true"');
    expect(markup).toContain("Hidden body");
  });

  it("hides the panel and marks the trigger collapsed when closed", () => {
    const markup = renderCollapsible(false);
    expect(markup).toContain('aria-expanded="false"');
    expect(markup).not.toContain("Hidden body");
  });
});

describe("CheckboxGroup", () => {
  function renderParent(value: string[]) {
    return renderToStaticMarkup(
      <CheckboxGroup allValues={["a", "b"]} value={value}>
        <Checkbox aria-label="All" parent />
        <Checkbox aria-label="A" value="a" />
        <Checkbox aria-label="B" value="b" />
      </CheckboxGroup>,
    );
  }

  it("marks the parent indeterminate when only some children are checked", () => {
    expect(renderParent(["a"])).toContain('aria-checked="mixed"');
  });

  it("checks the parent when every child is checked", () => {
    expect(renderParent(["a", "b"])).not.toContain('aria-checked="mixed"');
  });
});

describe("NumberField", () => {
  function renderNumberField(value: number) {
    return renderToStaticMarkup(
      <NumberField max={10} min={0} value={value}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput aria-label="Quantity" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>,
    );
  }

  function isDisabled(markup: string, slot: string) {
    return new RegExp(`<button[^>]*aria-disabled="true"[^>]*data-slot="${slot}"`).test(markup);
  }

  it("disables the increment stepper at max", () => {
    const markup = renderNumberField(10);
    expect(isDisabled(markup, "number-field-increment")).toBe(true);
    expect(isDisabled(markup, "number-field-decrement")).toBe(false);
  });

  it("marks the stepper at min with data-disabled", () => {
    expect(renderNumberField(0)).toMatch(/<button[^>]*data-disabled[^>]*data-slot="number-field-decrement"/);
  });

  it("disables the decrement stepper at min", () => {
    const markup = renderNumberField(0);
    expect(isDisabled(markup, "number-field-decrement")).toBe(true);
    expect(isDisabled(markup, "number-field-increment")).toBe(false);
  });
});

describe("Progress", () => {
  it("renders the indeterminate state when value is null", () => {
    expect(renderToStaticMarkup(<Progress value={null} />)).toContain("w-1/3");
  });

  it("shares its track and indicator classes with Meter", () => {
    const progress = renderToStaticMarkup(<Progress value={40} />);
    const meter = renderToStaticMarkup(<Meter value={40} />);
    expect(classesOf(progress, "progress-track")).toEqual(classesOf(meter, "meter-track"));
    expect(classesOf(progress, "progress-indicator")).toEqual(classesOf(meter, "meter-indicator"));
  });
});

describe("Slider", () => {
  it("names each thumb of a range by default", () => {
    const markup = renderToStaticMarkup(<Slider defaultValue={[20, 60]} />);
    expect(markup).toContain('aria-label="Thumb 1"');
    expect(markup).toContain('aria-label="Thumb 2"');
  });
});

describe("SegmentedControl", () => {
  it("draws the thumb only in the checked item", () => {
    const markup = renderToStaticMarkup(
      <SegmentedControl aria-label="Billing period" defaultValue="yearly">
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
      </SegmentedControl>,
    );
    expect(markup.match(/data-slot="segment-thumb"/g)).toHaveLength(1);
    expect(markup).toMatch(/<button[^>]*aria-checked="true"[^>]*>.*?segment-thumb.*?Yearly/);
  });

  it("renders each item as a radio button that never submits a form", () => {
    const markup = renderToStaticMarkup(
      <SegmentedControl aria-label="View" size="sm">
        <SegmentedControlItem value="list">List</SegmentedControlItem>
      </SegmentedControl>,
    );
    expect(markup).toMatch(/<button[^>]*type="button"[^>]*role="radio"|<button[^>]*role="radio"[^>]*type="button"/);
    expect(markup).toContain('data-size="sm"');
  });
});

describe("InputGroup", () => {
  it("names the group and hands the input its own slot", () => {
    const markup = renderToStaticMarkup(
      <InputGroup>
        <InputGroupInput aria-label="Search" />
      </InputGroup>,
    );
    expect(markup).toContain('role="group"');
    expect(markup).toMatch(/class="contents"[^>]*data-slot="input-control"/);
  });
});

describe("Pagination", () => {
  it("marks the active page as current with the outline style", () => {
    const markup = renderToStaticMarkup(
      <PaginationLink href="#" isActive>
        2
      </PaginationLink>,
    );
    expect(markup).toContain('aria-current="page"');
    expect(markup).toContain("data-active");
  });

  it("leaves other pages without aria-current", () => {
    expect(renderToStaticMarkup(<PaginationLink href="#">3</PaginationLink>)).not.toContain("aria-current");
  });
});

describe("Command", () => {
  const commands = ["New snippet", "Open settings", "Share link"];

  function renderCommand(query: string) {
    return renderToStaticMarkup(
      <Command defaultValue={query} items={commands}>
        <CommandInput aria-label="Search commands" />
        <CommandPanel>
          <CommandEmpty>No commands found.</CommandEmpty>
          <CommandList>
            {(command: string) => (
              <CommandItem key={command} value={command}>
                {command}
              </CommandItem>
            )}
          </CommandList>
        </CommandPanel>
      </Command>,
    );
  }

  it("renders every command when the query is empty", () => {
    const markup = renderCommand("");
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining(["command-input", "command-panel", "command-list", "command-item"]),
    );
    commands.forEach((command) => expect(markup).toContain(command));
  });

  it("filters the list to commands that match the query", () => {
    const markup = renderCommand("sett");
    expect(markup).toContain("Open settings");
    expect(markup).not.toContain("New snippet");
    expect(markup).not.toContain("Share link");
  });

  it("shows the empty text when nothing matches", () => {
    const markup = renderCommand("zzz");
    expect(markup).toContain("No commands found.");
    expect(markup).not.toContain('data-slot="command-item"');
  });
});

describe("AvatarGroup", () => {
  it("overlaps avatars and ends with a count", () => {
    const markup = renderToStaticMarkup(
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>,
    );
    expect(slotsIn(markup)).toEqual(expect.arrayContaining(["avatar-group", "avatar", "avatar-group-count"]));
  });
});

function ChatPreview() {
  const scroll = useChatScroll();
  return (
    <ChatConversation jumpLabel="Latest" label="Messages with Maya" scroll={scroll}>
      <ChatMessage author="Maya" side={ChatSide.Incoming}>
        Morning!
      </ChatMessage>
      <ChatMessage footer={<ChatDeliveryIndicator label="Read" status={ChatDeliveryStatus.Read} />} side={ChatSide.Outgoing}>
        Hi
      </ChatMessage>
      <ChatTypingIndicator label="Maya is typing…" />
    </ChatConversation>
  );
}

describe("Chat", () => {
  it("renders a log of messages with their parts", () => {
    const markup = renderToStaticMarkup(<ChatPreview />);
    expect(markup).toContain('role="log"');
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining([
        "chat-conversation",
        "chat-message",
        "chat-message-avatar",
        "chat-message-header",
        "chat-message-bubble",
        "chat-message-text",
        "chat-message-footer",
        "chat-delivery-indicator",
        "chat-typing-indicator",
        "loader-figure",
      ]),
    );
  });

  it("shows the author only on incoming messages", () => {
    const markup = renderToStaticMarkup(
      <ChatMessage author="Me" side={ChatSide.Outgoing}>
        Hi
      </ChatMessage>,
    );
    expect(markup).not.toContain("chat-message-header");
    expect(markup).toContain('data-side="outgoing"');
  });
});

function renderComposer(defaultValue?: string) {
  return renderToStaticMarkup(
    <Composer defaultValue={defaultValue} onSubmit={() => undefined}>
      <ComposerInput aria-label="Message Maya" />
      <ComposerActions>
        <ComposerSubmit />
      </ComposerActions>
    </Composer>,
  );
}

describe("Composer", () => {
  it("renders a form with a textarea and a send button", () => {
    const markup = renderComposer();
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining(["composer", "composer-input", "composer-actions", "composer-submit"]),
    );
    expect(markup).toContain('type="submit"');
    expect(markup).toContain('aria-label="Send"');
  });

  it("disables send until there is text", () => {
    expect(renderComposer()).toMatch(/data-slot="composer-submit"[^>]*disabled|disabled=""[^>]*data-slot="composer-submit"/);
    expect(renderComposer("Lunch?")).not.toMatch(/disabled=""/);
  });
});
