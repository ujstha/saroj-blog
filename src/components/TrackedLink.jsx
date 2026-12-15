"use client";

import { trackEvent } from "@/utils/analytics";

export function TrackedLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}) {
  return (
    <a
      {...props}
      onClick={(e) => {
        if (eventName) trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
