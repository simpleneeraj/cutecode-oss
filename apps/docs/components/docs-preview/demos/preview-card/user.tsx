import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { PreviewCard, PreviewCardPopup, PreviewCardTrigger } from "@cutecode/ui/components/preview-card";
import { CalendarMinimalisticIcon } from "@solar-icons/react/linear/calendar-minimalistic";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";

import { previewCardUserStyles } from "./user.style";

const styles = previewCardUserStyles();

export function PreviewCardUser() {
  return (
    <p className={styles.line()}>
      Opened by{" "}
      <PreviewCard>
        <PreviewCardTrigger className={styles.trigger()} render={<span tabIndex={0} />}>
          Maya Chen
        </PreviewCardTrigger>
        <PreviewCardPopup align="start" className={styles.popup()}>
          <div className={styles.header()}>
            <Avatar aria-hidden="true" className={styles.avatar()}>
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <div className={styles.identity()}>
              <span className={styles.name()}>Maya Chen</span>
              <span className={styles.handle()}>@mayachen</span>
            </div>
          </div>
          <p className={styles.bio()}>Design engineer on the Payments team. Writes about forms and motion.</p>
          <div className={styles.details()}>
            <span className={styles.detail()}>
              <UsersGroupRoundedIcon aria-hidden="true" className={styles.icon()} />
              1.2k followers
            </span>
            <span className={styles.detail()}>
              <MapPointIcon aria-hidden="true" className={styles.icon()} />
              Lisbon
            </span>
            <span className={styles.detail()}>
              <CalendarMinimalisticIcon aria-hidden="true" className={styles.icon()} />
              Joined March 2024
            </span>
          </div>
        </PreviewCardPopup>
      </PreviewCard>{" "}
      3 hours ago
    </p>
  );
}
