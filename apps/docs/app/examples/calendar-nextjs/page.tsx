import { NextjsPageExample } from "@/components/data-examples/live/nextjs/page-example";

import { previewPageStyles } from "../../preview/[id]/style";

const styles = previewPageStyles();

export default function CalendarNextjsExamplePage() {
  return (
    <main className={styles.page()}>
      <NextjsPageExample />
    </main>
  );
}
