"use client";

import { Button } from "@cutecode/ui/components/button";
import { Notification } from "@cutecode/ui/tactile/notification";
import { Tone } from "@cutecode/ui/tactile/tone";
import { RocketIcon } from "@solar-icons/react/linear/rocket";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";

import { notificationSendTestStyles } from "./send-test.style";

type TestNotification = { id: number; body: string };

const maxShown = 3;

const deployMessages = [
  "cutecode.app is live. Deploy 4f2a91c took 48 seconds.",
  "Preview for pull request 128 is ready to review.",
  "Rolled back to deploy 9b03e7d. The site is back up.",
];

const bannerMotion = {
  initial: { y: -16, scale: 0.96 },
  animate: { y: 0, scale: 1 },
  exit: { y: 8, scale: 0.9 },
};

const styles = notificationSendTestStyles();

export function NotificationSendTest() {
  const [sent, setSent] = useState<TestNotification[]>([]);

  function sendTest() {
    setSent((current) => {
      const id = (current[0]?.id ?? 0) + 1;
      const body = deployMessages[(id - 1) % deployMessages.length] ?? "";
      return [{ id, body }, ...current].slice(0, maxShown);
    });
  }

  return (
    <div className={styles.panel()}>
      <div className={styles.row()}>
        <div className={styles.text()}>
          <span className={styles.label()}>Deploy alerts</span>
          <span className={styles.hint()}>Get a banner when a deploy finishes.</span>
        </div>
        <Button onClick={sendTest} size="sm" variant="gray">
          Send test
        </Button>
      </div>
      <MotionConfig reducedMotion="user">
        <ol aria-label="Test notifications" className={styles.list()}>
          <AnimatePresence initial={false} mode="popLayout">
            {sent.map((notification) => (
              <motion.li key={notification.id} layout {...bannerMotion}>
                <Notification
                  body={notification.body}
                  icon={RocketIcon}
                  time="now"
                  title="Deploys"
                  tone={Tone.Accent}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </MotionConfig>
    </div>
  );
}
