import { Button } from "@cutecode/ui/components/button";
import Link from "next/link";
import type { ReactNode } from "react";

import { BrandMark } from "./brand-mark";
import { siteLinks } from "./constants";
import { GithubLink } from "./github-link";
import { HeaderLinks } from "./header-links";
import { PhoneMenu } from "./phone-menu";
import { SearchTrigger } from "./search-trigger";
import { HeaderLayout, siteHeaderStyles } from "./style";
import { ThemeToggle } from "./theme-toggle";

type SiteHeaderProps = {
  actions?: ReactNode;
  layout?: HeaderLayout;
};

export function SiteHeader({ actions, layout = HeaderLayout.Floating }: SiteHeaderProps) {
  const styles = siteHeaderStyles({ layout });

  return (
    <header className={styles.root()}>
      <div className={styles.bar()}>
        <Link aria-label="CuteUI home" className={styles.brandLink()} href={siteLinks.home}>
          <BrandMark />
        </Link>
        <HeaderLinks />
        <div className={styles.actions()}>
          <SearchTrigger />
          {actions}
          <ThemeToggle />
          <span className={styles.wide()}>
            <GithubLink />
          </span>
          <span className={styles.extraWide()}>
            <Button render={<Link href={siteLinks.installation} />} size="sm">
              Get started
            </Button>
          </span>
          <PhoneMenu />
        </div>
      </div>
    </header>
  );
}
