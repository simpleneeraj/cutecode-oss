"use client";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from "@cutecode/ui/components/alert-dialog";
import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@cutecode/ui/components/menu";
import { Logout2Icon } from "@solar-icons/react/linear/logout-2";
import { MenuDotsIcon } from "@solar-icons/react/linear/menu-dots";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { UserPlusIcon } from "@solar-icons/react/linear/user-plus";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { Fragment, useState } from "react";
import { alertDialogFromMenuStyles } from "./from-menu.style";

const styles = alertDialogFromMenuStyles();

function WorkspaceActions({ onLeave }: { onLeave: () => void }) {
  return (
    <Menu>
      <MenuTrigger render={<Button aria-label="Actions for Northwind Studio" size="icon-sm" variant="ghost" />}>
        <MenuDotsIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem>
          <SettingsIcon aria-hidden="true" />
          Workspace settings
        </MenuItem>
        <MenuItem>
          <UserPlusIcon aria-hidden="true" />
          Invite people
        </MenuItem>
        <MenuSeparator />
        <MenuItem onClick={onLeave} variant="destructive">
          <Logout2Icon aria-hidden="true" />
          Leave workspace
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}

export function AlertDialogFromMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Fragment>
      <div className={styles.root()}>
        <UsersGroupRoundedIcon aria-hidden="true" className={styles.icon()} />
        <div className={styles.details()}>
          <span className={styles.name()}>Northwind Studio</span>
          <span className={styles.meta()}>12 members, you are an editor</span>
        </div>
        <WorkspaceActions onLeave={() => setIsOpen(true)} />
      </div>
      <AlertDialog onOpenChange={setIsOpen} open={isOpen}>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Leave Northwind Studio?</AlertDialogTitle>
            <AlertDialogDescription>
              You lose access to its projects and snippets. An admin has to invite you to come back.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="gray" />}>Stay</AlertDialogClose>
            <AlertDialogClose render={<Button variant="destructive" />}>Leave workspace</AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </Fragment>
  );
}
