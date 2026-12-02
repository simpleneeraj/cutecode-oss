"use client";

import { Toast } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { DangerCircleIcon } from "@solar-icons/react/linear/danger-circle";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";
import { InfoCircleIcon } from "@solar-icons/react/linear/info-circle";

import { cn } from "../lib/cn";
import { buttonVariants } from "./button";
import { Spinner } from "./spinner";

const toastManager = Toast.createToastManager();
const anchoredToastManager = Toast.createToastManager();

const toastIconClassName =
  "in-data-[type=error]:text-destructive-foreground in-data-[type=info]:text-brand-ink in-data-[type=success]:text-success-foreground in-data-[type=warning]:text-warning-foreground";

const toastIcons = new Map<string, ReactNode>([
  ["error", <DangerCircleIcon key="error" className={toastIconClassName} />],
  ["info", <InfoCircleIcon key="info" className={toastIconClassName} />],
  ["success", <CheckCircleIcon key="success" className={toastIconClassName} />],
  ["warning", <DangerTriangleIcon key="warning" className={toastIconClassName} />],
]);

type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

type ToastPortalProps = {
  portalProps?: Toast.Portal.Props;
};

type ToastProviderProps = Toast.Provider.Props &
  ToastPortalProps & {
    position?: ToastPosition;
  };

function readSwipeDirections(position: ToastPosition): Toast.Root.Props["swipeDirection"] {
  const verticalDirection = position.startsWith("top") ? "up" : "down";
  if (position.includes("center")) {
    return [verticalDirection];
  }
  if (position.includes("left")) {
    return ["left", verticalDirection];
  }
  return ["right", verticalDirection];
}

function readTooltipStyle(data: unknown) {
  return typeof data === "object" && data !== null && "tooltipStyle" in data && data.tooltipStyle === true;
}

function ToastProvider({ children, position = "bottom-right", portalProps, ...props }: ToastProviderProps) {
  return (
    <Toast.Provider toastManager={toastManager} {...props}>
      {children}
      <Toasts portalProps={portalProps} position={position} />
    </Toast.Provider>
  );
}

function ToastIcon({ type }: { type?: string }) {
  const icon = type ? toastIcons.get(type) : undefined;
  const isLoading = type === "loading";
  if (!isLoading && !icon) {
    return null;
  }
  return (
    <div
      className="flex h-lh shrink-0 items-center [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
      data-slot="toast-icon"
    >
      {icon ?? <Spinner aria-hidden="true" className="text-muted-foreground" />}
    </div>
  );
}

function Toasts({ position = "bottom-right", portalProps }: ToastPortalProps & { position: ToastPosition }) {
  const { toasts } = Toast.useToastManager();

  return (
    <Toast.Portal data-slot="toast-portal" {...portalProps}>
      <Toast.Viewport
        className="toast-viewport fixed z-50 mx-auto flex max-w-90 data-[position*=bottom]:bottom-(--toast-inset) data-[position*=left]:left-(--toast-inset) data-[position*=right]:right-(--toast-inset) data-[position*=top]:top-(--toast-inset) data-[position*=center]:left-1/2 data-[position*=center]:-translate-x-1/2"
        data-position={position}
        data-slot="toast-viewport"
      >
        {toasts.map((toast) => {
          return (
            <Toast.Root
              className="toast-stack glass squircle rounded-density-control edge text-foreground shadow-glass"
              data-position={position}
              key={toast.id}
              swipeDirection={readSwipeDirections(position)}
              toast={toast}
            >
              <Toast.Content className="pointer-events-auto flex items-center justify-between gap-1.5 overflow-hidden px-3.5 py-3 text-density-subheadline transition-opacity duration-250 data-behind:not-data-expanded:pointer-events-none data-behind:opacity-0 data-expanded:opacity-100">
                <div className="flex gap-2">
                  <ToastIcon type={toast.type} />

                  <div className="flex flex-col gap-0.5">
                    <Toast.Title className="font-medium" data-slot="toast-title" />
                    <Toast.Description className="text-muted-foreground" data-slot="toast-description" />
                  </div>
                </div>
                {toast.actionProps && (
                  <Toast.Action className={buttonVariants({ size: "xs" })} data-slot="toast-action">
                    {toast.actionProps.children}
                  </Toast.Action>
                )}
              </Toast.Content>
            </Toast.Root>
          );
        })}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

function AnchoredToastProvider({ children, portalProps, ...props }: Toast.Provider.Props & ToastPortalProps) {
  return (
    <Toast.Provider toastManager={anchoredToastManager} {...props}>
      {children}
      <AnchoredToasts portalProps={portalProps} />
    </Toast.Provider>
  );
}

function AnchoredToasts({ portalProps }: ToastPortalProps) {
  const { toasts } = Toast.useToastManager();

  return (
    <Toast.Portal data-slot="toast-portal-anchored" {...portalProps}>
      <Toast.Viewport className="outline-none" data-slot="toast-viewport-anchored">
        {toasts.map((toast) => {
          const tooltipStyle = readTooltipStyle(toast.data);
          const positionerProps = toast.positionerProps;

          if (!positionerProps?.anchor) {
            return null;
          }

          return (
            <Toast.Positioner
              className="max-w-anchored z-50"
              data-slot="toast-positioner"
              key={toast.id}
              sideOffset={positionerProps.sideOffset ?? 4}
              toast={toast}
            >
              <Toast.Root
                className={cn(
                  "relative text-balance text-density-footnote transition-popup data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
                  tooltipStyle
                    ? "glass rounded-density-control edge text-foreground shadow-raised"
                    : "glass squircle rounded-density-control edge text-foreground shadow-glass",
                )}
                data-slot="toast-popup"
                toast={toast}
              >
                {tooltipStyle ? (
                  <Toast.Content className="pointer-events-auto px-2 py-1">
                    <Toast.Title data-slot="toast-title" />
                  </Toast.Content>
                ) : (
                  <Toast.Content className="pointer-events-auto flex items-center justify-between gap-1.5 overflow-hidden px-3.5 py-3 text-density-subheadline">
                    <div className="flex gap-2">
                      <ToastIcon type={toast.type} />

                      <div className="flex flex-col gap-0.5">
                        <Toast.Title className="font-medium" data-slot="toast-title" />
                        <Toast.Description className="text-muted-foreground" data-slot="toast-description" />
                      </div>
                    </div>
                    {toast.actionProps && (
                      <Toast.Action className={buttonVariants({ size: "xs" })} data-slot="toast-action">
                        {toast.actionProps.children}
                      </Toast.Action>
                    )}
                  </Toast.Content>
                )}
              </Toast.Root>
            </Toast.Positioner>
          );
        })}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export {
  ToastProvider,
  type ToastPosition,
  toastManager,
  AnchoredToastProvider,
  anchoredToastManager,
  Toast as ToastPrimitive,
};
