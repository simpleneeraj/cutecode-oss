"use client";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@cutecode/ui/components/alert";
import { Button } from "@cutecode/ui/components/button";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";

const noticeMotion = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export function AlertDismissible() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence initial={false} mode="wait">
        {isOpen ? (
          <motion.div className="w-full" key="notice" {...noticeMotion}>
            <Alert variant="info">
              <UsersGroupRoundedIcon aria-hidden="true" />
              <AlertTitle>Shared calendars are here</AlertTitle>
              <AlertDescription>Invite your team to see and edit the same events.</AlertDescription>
              <AlertAction>
                <Button aria-label="Dismiss notice" onClick={() => setIsOpen(false)} size="icon-sm" variant="ghost">
                  <CloseIcon aria-hidden="true" />
                </Button>
              </AlertAction>
            </Alert>
          </motion.div>
        ) : (
          <motion.div key="restore" {...noticeMotion}>
            <Button onClick={() => setIsOpen(true)} size="sm" variant="gray">
              Show notice
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
