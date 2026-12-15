"use client";

import { TrackedLink } from "@/components/TrackedLink";

export function FooterCoffeeLink({ className }) {
  return (
    <TrackedLink
      href="/buy-me-a-coffee?amount=2"
      eventName="coffee_click"
      eventParams={{ placement: "footer" }}
      className={className}
    >
      Buy me a coffee (€2)
    </TrackedLink>
  );
}
