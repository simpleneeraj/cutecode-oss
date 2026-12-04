"use client";

import { Toggle } from "@cutecode/ui/components/toggle";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@cutecode/ui/components/toolbar";
import { CircleIcon } from "@solar-icons/react/linear/circle";
import { CursorIcon } from "@solar-icons/react/linear/cursor";
import { EraserIcon } from "@solar-icons/react/linear/eraser";
import { HandIcon } from "@solar-icons/react/linear/hand";
import { PenIcon } from "@solar-icons/react/linear/pen";
import { TextFieldIcon } from "@solar-icons/react/linear/text-field";
import { useState } from "react";
import type { ReactNode } from "react";

enum CanvasTool {
  Select = "select",
  Hand = "hand",
  Pen = "pen",
  Ellipse = "ellipse",
  Text = "text",
  Eraser = "eraser",
}

type ToolOption = {
  value: CanvasTool;
  label: string;
  icon: ReactNode;
};

const moveTools: ToolOption[] = [
  { icon: <CursorIcon aria-hidden="true" />, label: "Select", value: CanvasTool.Select },
  { icon: <HandIcon aria-hidden="true" />, label: "Hand", value: CanvasTool.Hand },
];

const drawTools: ToolOption[] = [
  { icon: <PenIcon aria-hidden="true" />, label: "Pen", value: CanvasTool.Pen },
  { icon: <CircleIcon aria-hidden="true" />, label: "Ellipse", value: CanvasTool.Ellipse },
  { icon: <TextFieldIcon aria-hidden="true" />, label: "Text", value: CanvasTool.Text },
];

const eraserTool: ToolOption = { icon: <EraserIcon aria-hidden="true" />, label: "Eraser", value: CanvasTool.Eraser };

type ToolButtonProps = {
  tool: ToolOption;
  activeTool: CanvasTool;
  onSelect: (tool: CanvasTool) => void;
};

function ToolButton({ tool, activeTool, onSelect }: ToolButtonProps) {
  return (
    <ToolbarButton
      aria-label={tool.label}
      render={<Toggle onPressedChange={() => onSelect(tool.value)} pressed={activeTool === tool.value} />}
    >
      {tool.icon}
    </ToolbarButton>
  );
}

export function ToolbarVertical() {
  const [activeTool, setActiveTool] = useState(CanvasTool.Select);

  return (
    <Toolbar aria-label="Canvas tools" orientation="vertical">
      <ToolbarGroup aria-label="Move">
        {moveTools.map((tool) => (
          <ToolButton activeTool={activeTool} key={tool.value} onSelect={setActiveTool} tool={tool} />
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup aria-label="Draw">
        {drawTools.map((tool) => (
          <ToolButton activeTool={activeTool} key={tool.value} onSelect={setActiveTool} tool={tool} />
        ))}
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolButton activeTool={activeTool} onSelect={setActiveTool} tool={eraserTool} />
    </Toolbar>
  );
}
