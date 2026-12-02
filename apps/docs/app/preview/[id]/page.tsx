import { notFound } from "next/navigation";

import { ExampleId } from "@/components/calendar-docs/example-id";
import { findVariant } from "@/components/calendar-docs/example-variants";
import { ExamplePreview } from "@/components/calendar-docs/previews";
import { demoFrameMetadata } from "@/lib/demo-frame-metadata";

import { previewPageStyles } from "./style";

type PreviewPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ variant?: string | string[] }>;
};

export const metadata = demoFrameMetadata;

const styles = previewPageStyles();

function findExampleId(id: string) {
  return Object.values(ExampleId).find((candidate) => candidate === id);
}

export default async function PreviewPage({ params, searchParams }: PreviewPageProps) {
  const { id } = await params;
  const { variant } = await searchParams;
  const wantedVariant = typeof variant === "string" ? variant : undefined;
  const exampleId = findExampleId(id);
  const isMissing = exampleId === undefined;
  if (isMissing) {
    notFound();
  }

  return (
    <main className={styles.page()}>
      <ExamplePreview id={exampleId} variant={findVariant(exampleId, wantedVariant)} />
    </main>
  );
}

export function generateStaticParams() {
  return Object.values(ExampleId).map((id) => ({ id }));
}
