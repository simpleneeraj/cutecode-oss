import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";

import { avatarStatusStyles, Presence } from "./status.style";

const presenceLabel: Record<Presence, string> = {
  [Presence.Online]: "Online",
  [Presence.Away]: "Away",
  [Presence.Offline]: "Offline",
};

const teammates = [
  { id: "priya", name: "Priya Shah", initials: "PS", presence: Presence.Online },
  { id: "jordan", name: "Jordan Kim", initials: "JK", presence: Presence.Away },
  { id: "maya", name: "Maya Chen", initials: "MC", presence: Presence.Offline },
];

export function AvatarStatus() {
  return (
    <ul aria-label="Design team" className={avatarStatusStyles().list()}>
      {teammates.map((teammate) => {
        const styles = avatarStatusStyles({ presence: teammate.presence });
        return (
          <li className={styles.row()} key={teammate.id}>
            <span className={styles.frame()}>
              <Avatar>
                <AvatarFallback>{teammate.initials}</AvatarFallback>
              </Avatar>
              <span aria-hidden="true" className={styles.dot()} />
            </span>
            <span className={styles.name()}>{teammate.name}</span>
            <span className={styles.label()}>{presenceLabel[teammate.presence]}</span>
          </li>
        );
      })}
    </ul>
  );
}
