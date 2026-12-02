import { NextjsPageExample } from "@/components/data-examples/live/nextjs/page-example";
import { demoFrameMetadata } from "@/lib/demo-frame-metadata";

import { previewPageStyles } from "../../preview/[id]/style";

export const metadata = demoFrameMetadata;

const styles = previewPageStyles();

export default function CalendarNextjsExamplePage() {
  return (
    <main className={styles.page()}>
      <NextjsPageExample />
    </main>
  );
}
