import type { Metadata, Viewport } from "next";

import { AgentTeaser } from "@/components/home/agent-teaser";
import { CalendarTeaser } from "@/components/home/calendar-teaser";
import { DocsTeaser } from "@/components/home/docs-teaser";
import { Hero } from "@/components/home/hero";
import { InstallSection } from "@/components/home/install-section";
import { ObjectsBento } from "@/components/home/objects-bento";
import { PricingTeaser } from "@/components/home/pricing-teaser";
import { SiteFooter } from "@/components/home/site-footer";
import { ThemeSection } from "@/components/home/theme-section";
import { JsonLd } from "@/lib/json-ld";
import { createPageMetadata, PageKind } from "@/lib/metadata";
import { site } from "@/lib/site";

import { homePageStyles } from "./style";

export const metadata: Metadata = {
  ...createPageMetadata({ title: site.title, description: site.description, path: "/", kind: PageKind.Website }),
  title: { absolute: site.title },
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

const homeStructuredData = {
  "@graph": [
    { "@type": "WebSite", name: site.name, url: site.url, description: site.description },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      url: site.url,
      description: site.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
    },
  ],
};

const styles = homePageStyles();

export default function HomePage() {
  return (
    <div className={styles.root()}>
      <JsonLd data={homeStructuredData} />
      <div className={styles.sections()}>
        <Hero />
        <InstallSection />
        <ObjectsBento />
        <ThemeSection />
        <CalendarTeaser />
        <AgentTeaser />
        <DocsTeaser />
        <PricingTeaser />
      </div>
      <SiteFooter />
    </div>
  );
}
