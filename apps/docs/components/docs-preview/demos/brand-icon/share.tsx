"use client";

import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Button } from "@cutecode/ui/components/button";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { LinkMinimalisticIcon } from "@solar-icons/react/linear/link-minimalistic";
import { useState } from "react";
import { brandIconShareStyles } from "./share.style";

const postUrl = "https://cuteui.dev/docs/components/brand-icon";
const encodedPostUrl = encodeURIComponent(postUrl);

const shareTargets = [
  { brand: Brand.X, label: "Share on X", href: `https://x.com/intent/post?url=${encodedPostUrl}` },
  {
    brand: Brand.LinkedIn,
    label: "Share on LinkedIn",
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedPostUrl}`,
  },
  {
    brand: Brand.Facebook,
    label: "Share on Facebook",
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodedPostUrl}`,
  },
];

const styles = brandIconShareStyles();

export function BrandIconShare() {
  const [isCopied, setIsCopied] = useState(false);

  function copyLink() {
    navigator.clipboard.writeText(postUrl).then(() => setIsCopied(true));
  }

  return (
    <div className={styles.row()}>
      <span className={styles.label()}>Share this post</span>
      <div className={styles.actions()}>
        {shareTargets.map((target) => (
          <Button
            aria-label={target.label}
            key={target.brand}
            render={<a href={target.href} rel="noreferrer" target="_blank" />}
            size="icon"
            variant="outline"
          >
            <BrandIcon brand={target.brand} />
          </Button>
        ))}
        <Button onClick={copyLink} variant="outline">
          {isCopied ? <CheckCircleIcon aria-hidden="true" /> : <LinkMinimalisticIcon aria-hidden="true" />}
          {isCopied ? "Copied" : "Copy link"}
        </Button>
      </div>
    </div>
  );
}
