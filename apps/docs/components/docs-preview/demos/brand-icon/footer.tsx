import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Button } from "@cutecode/ui/components/button";
import { brandIconFooterStyles } from "./footer.style";

const socialLinks = [
  { brand: Brand.X, label: "Follow on X", href: "https://x.com" },
  { brand: Brand.LinkedIn, label: "Follow on LinkedIn", href: "https://www.linkedin.com" },
  { brand: Brand.Facebook, label: "Follow on Facebook", href: "https://www.facebook.com" },
];

const styles = brandIconFooterStyles();

export function BrandIconFooter() {
  return (
    <footer className={styles.footer()}>
      <div className={styles.text()}>
        <span className={styles.name()}>Cute UI</span>
        <span className={styles.note()}>React components for product teams.</span>
      </div>
      <nav aria-label="Social links" className={styles.links()}>
        {socialLinks.map((socialLink) => (
          <Button
            aria-label={socialLink.label}
            key={socialLink.brand}
            render={<a href={socialLink.href} rel="noreferrer" target="_blank" />}
            size="icon-sm"
            variant="ghost"
          >
            <BrandIcon brand={socialLink.brand} />
          </Button>
        ))}
      </nav>
    </footer>
  );
}
