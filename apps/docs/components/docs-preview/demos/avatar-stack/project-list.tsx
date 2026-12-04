import { Card, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { AvatarStack } from "@cutecode/ui/tactile/avatar-stack";
import { Tone } from "@cutecode/ui/tactile/tone";

import { avatarStackProjectListStyles } from "./project-list.style";

const projects = [
  {
    id: "website",
    name: "Website redesign",
    meta: "Updated today",
    team: [
      { id: "ada", initials: "AL", tone: Tone.Accent },
      { id: "grace", initials: "GH" },
      { id: "linus", initials: "LT" },
    ],
  },
  {
    id: "onboarding",
    name: "New customer onboarding emails",
    meta: "Updated yesterday",
    team: [
      { id: "margaret", initials: "MH" },
      { id: "alan", initials: "AT" },
    ],
  },
  {
    id: "pricing",
    name: "Pricing page test",
    meta: "Updated 3 days ago",
    team: [{ id: "edsger", initials: "ED" }],
  },
];

const styles = avatarStackProjectListStyles();

export function AvatarStackProjectList() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Projects</CardTitle>
      </CardHeader>
      <CardPanel>
        <ul className={styles.list()}>
          {projects.map((project) => (
            <li className={styles.row()} key={project.id}>
              <div className={styles.details()}>
                <span className={styles.name()}>{project.name}</span>
                <span className={styles.meta()}>{project.meta}</span>
              </div>
              <span className={styles.team()}>
                <AvatarStack people={project.team} />
              </span>
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
