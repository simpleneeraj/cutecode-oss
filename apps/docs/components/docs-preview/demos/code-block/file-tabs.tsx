"use client";

import { Button } from "@cutecode/ui/components/button";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";
import { CodeBlock } from "@cutecode/ui/tactile/code-block";
import { DisketteIcon } from "@solar-icons/react/linear/diskette";
import { useState } from "react";

import { codeBlockFileTabsStyles } from "./file-tabs.style";

enum SnippetFile {
  Route = "route.ts",
  Schema = "schema.ts",
}

const files = [
  {
    name: SnippetFile.Route,
    lines: [
      'import { uploadSchema } from "./schema";',
      "",
      "export async function POST(request: Request) {",
      "  const upload = uploadSchema.parse(await request.json());",
      "  return Response.json(upload);",
      "}",
    ],
  },
  {
    name: SnippetFile.Schema,
    lines: [
      'import { z } from "zod";',
      "",
      "export const uploadSchema = z.object({",
      "  name: z.string().min(1),",
      "  size: z.number().max(10_000_000),",
      "});",
    ],
  },
];

const styles = codeBlockFileTabsStyles();

export function CodeBlockFileTabs() {
  const [activeFile, setActiveFile] = useState(SnippetFile.Schema);
  const [savedFiles, setSavedFiles] = useState([SnippetFile.Route]);
  const isActiveFileSaved = savedFiles.includes(activeFile);

  function selectFile(value: unknown) {
    const file = files.find((item) => item.name === value);
    if (!file) {
      return;
    }
    setActiveFile(file.name);
  }

  return (
    <Tabs className={styles.root()} onValueChange={selectFile} value={activeFile}>
      <div className={styles.header()}>
        <TabsList aria-label="Files">
          {files.map((file) => (
            <TabsTab key={file.name} value={file.name}>
              {file.name}
            </TabsTab>
          ))}
        </TabsList>
        <Button
          disabled={isActiveFileSaved}
          onClick={() => setSavedFiles([...savedFiles, activeFile])}
          size="sm"
          variant="gray"
        >
          <DisketteIcon aria-hidden="true" />
          {isActiveFileSaved ? "Saved" : "Save file"}
        </Button>
      </div>
      {files.map((file) => (
        <TabsPanel key={file.name} value={file.name}>
          <CodeBlock isSaved={savedFiles.includes(file.name)} lines={file.lines} />
        </TabsPanel>
      ))}
    </Tabs>
  );
}
