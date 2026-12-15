"use client";

import { trackEvent } from "@/utils/analytics";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import { toast } from "react-toastify";

function isEmailJsConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
  );
}

export function EmailSignupForm({
  source,
  placeholder = "Email address",
  buttonLabel = "Email me new posts.",
  showCoffeeLink = true,
  className,
}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const configured = isEmailJsConfigured();

  const handleSubmit = (e) => {
    e.preventDefault();

    trackEvent("signup_submit", { source });

    if (!configured) {
      toast.error("Signup is not configured yet.");
      trackEvent("signup_submit_error", { source, reason: "not_configured" });
      return;
    }

    setLoading(true);
    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        e.target,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      )
      .then(
        () => {
          toast.success("Thanks — you're subscribed.");
          trackEvent("signup_submit_success", { source });
          setLoading(false);
        },
        () => {
          toast.error("Subscription failed. Please try again.");
          trackEvent("signup_submit_error", {
            source,
            reason: "provider_error",
          });
          setLoading(false);
        },
      );

    setEmail("");
  };

  return (
    <div className={className}>
      <form
        onSubmit={handleSubmit}
        className="relative overflow-hidden rounded-[22px] bg-white/10 p-2 backdrop-blur-md"
        aria-label="Email signup"
      >
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder={placeholder}
          className="animation bg-background/95 min-h-12 w-full rounded-[18px] border-none px-4 py-3 pr-44 text-primary outline-none"
        />
        <div className="absolute inset-y-0 right-0 p-2">
          <button
            type="submit"
            disabled={loading}
            className="animation min-h-10 rounded-[16px] bg-[linear-gradient(135deg,rgba(var(--primary-text-color-rgb),0.94),rgba(var(--accent-color-1-rgb),0.92))] px-4 py-2 text-sm font-semibold text-tertiary hover:shadow-[0_10px_20px_rgba(10,18,28,0.18)] disabled:cursor-wait disabled:opacity-80"
          >
            {loading ? "Sending..." : buttonLabel}
          </button>
        </div>
      </form>

      {showCoffeeLink && (
        <a
          href="/buy-me-a-coffee?amount=2"
          onClick={() =>
            trackEvent("coffee_click", { placement: source || "signup" })
          }
          className="mt-3 inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-white/80 underline-offset-4 transition hover:text-white hover:underline"
        >
          Or buy me a €2 coffee
        </a>
      )}
    </div>
  );
}
