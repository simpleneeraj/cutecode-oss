import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Badge } from "@cutecode/ui/components/badge";
import { VerifiedCheckIcon } from "@solar-icons/react/linear/verified-check";

import { badgeVerifiedStyles } from "./verified.style";

export function BadgeVerified() {
  const styles = badgeVerifiedStyles();
  return (
    <div className={styles.profile()}>
      <Avatar>
        <AvatarFallback>MR</AvatarFallback>
      </Avatar>
      <div className={styles.details()}>
        <div className={styles.nameRow()}>
          <span className={styles.name()}>Maya Rivera</span>
          <Badge variant="info">
            <VerifiedCheckIcon aria-hidden="true" />
            Verified
          </Badge>
        </div>
        <span className={styles.handle()}>Product designer at Lumen Labs</span>
      </div>
    </div>
  );
}
