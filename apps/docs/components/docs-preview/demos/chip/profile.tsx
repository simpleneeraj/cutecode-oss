"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Chip } from "@cutecode/ui/tactile/chip";
import { Tone } from "@cutecode/ui/tactile/tone";
import { VerifiedCheckIcon } from "@solar-icons/react/linear/verified-check";

import { chipProfileStyles } from "./profile.style";

const skills = ["React", "Accessibility", "Design systems", "Motion", "Next.js"];

const styles = chipProfileStyles();

export function ChipProfile() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <div className={styles.person()}>
          <Avatar>
            <AvatarFallback>MS</AvatarFallback>
          </Avatar>
          <div className={styles.name()}>
            <CardTitle className={styles.title()}>Maya Singh</CardTitle>
            <CardDescription className={styles.role()}>Frontend engineer at Northwind</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardPanel className={styles.section()}>
        <Chip icon={VerifiedCheckIcon} tone={Tone.Accent}>
          Open to work
        </Chip>
        <span className={styles.heading()}>Skills</span>
        <div className={styles.chips()}>
          {skills.map((skill) => (
            <Chip key={skill} tone={Tone.Gray}>
              {skill}
            </Chip>
          ))}
        </div>
      </CardPanel>
    </Card>
  );
}
