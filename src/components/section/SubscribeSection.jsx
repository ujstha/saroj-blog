"use client";

import { EmailSignupForm } from "@/components/EmailSignupForm";
import { useTranslation } from "@/utils/useTranslation";
import { Container } from "../ui";

export const SubscribeSection = () => {
  const { t } = useTranslation();

  return (
    <Container className="mb-16 mt-4 max-w-5xl">
      <div className="border-primary/10 relative overflow-hidden rounded-[30px] border bg-[linear-gradient(135deg,rgba(var(--primary-text-color-rgb),0.96),rgba(var(--accent-color-1-rgb),0.82))] px-5 py-6 text-white shadow-[0_24px_60px_rgba(10,18,28,0.16)] md:p-10">
        <div className="pointer-events-none absolute right-0 top-0 size-40 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 size-32 rounded-full bg-black/10 blur-3xl" />
        <p className="text-[11px] uppercase tracking-[0.34em] text-white/70">
          Stay in the loop
        </p>
        <p className="mt-3 text-2xl font-bold text-tertiary md:text-3xl">
          Get my next post by email
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
          Email only. No tracking pixels. Just the next essay when it’s ready.
        </p>
        <div className="mt-5 md:mt-6">
          <EmailSignupForm
            source="home"
            placeholder={t("subscribe.placeholder", "Email address")}
            buttonLabel="Email me new posts."
          />
        </div>
      </div>
    </Container>
  );
};
