"use client";

import { Button } from "@cutecode/ui/components/button";
import { CodeBlock } from "@cutecode/ui/tactile/code-block";
import { ArrowLeftIcon } from "@solar-icons/react/linear/arrow-left";
import { ArrowRightIcon } from "@solar-icons/react/linear/arrow-right";
import { useState } from "react";

import { codeBlockWalkthroughStyles } from "./walkthrough.style";

const lines = [
  'import { storage } from "@/lib/storage";',
  "",
  "export async function POST(request: Request) {",
  "  const form = await request.formData();",
  '  const file = await storage.put(form.get("file"));',
  "  return Response.json({ url: file.url });",
  "}",
];

const steps = [
  { line: 1, title: "Import the storage client", detail: "It reads your bucket name from the environment." },
  { line: 3, title: "Add a POST handler", detail: "Next.js runs it for every upload the user sends." },
  { line: 5, title: "Store the file", detail: "put saves the file and gives back its public URL." },
  { line: 6, title: "Send the URL back", detail: "The page shows the new file as soon as the URL arrives." },
];

const styles = codeBlockWalkthroughStyles();

export function CodeBlockWalkthrough() {
  const [stepIndex, setStepIndex] = useState(0);
  const step = steps[stepIndex];
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === steps.length - 1;

  return (
    <div className={styles.root()}>
      <CodeBlock highlightedLine={step.line} lines={lines} />
      <div aria-live="polite" className={styles.step()}>
        <p className={styles.count()}>
          Step {stepIndex + 1} of {steps.length}
        </p>
        <p className={styles.title()}>{step.title}</p>
        <p className={styles.detail()}>{step.detail}</p>
      </div>
      <div className={styles.actions()}>
        <Button disabled={isFirstStep} onClick={() => setStepIndex(stepIndex - 1)} variant="gray">
          <ArrowLeftIcon aria-hidden="true" />
          Back
        </Button>
        <Button disabled={isLastStep} onClick={() => setStepIndex(stepIndex + 1)}>
          Next
          <ArrowRightIcon aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
