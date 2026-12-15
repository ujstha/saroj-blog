import { headingFont } from "@/app/fonts";
import { TrackedLink } from "@/components/TrackedLink";
import { Container, Section } from "@/components/ui";

const DESCRIPTION =
  "Contact Saroj for engineering work, collaboration, or thoughtful conversations.";

export const metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Saroj Bartaula",
    description: DESCRIPTION,
    url: "/contact",
  },
};

const emailAddress = "sarojbartaula152@gmail.com";

export default function ContactPage() {
  return (
    <Section className="relative overflow-hidden pt-8 md:pt-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,rgba(var(--accent-color-1-rgb),0.14),transparent_60%)]" />
      <Container className="relative">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.2fr_0.9fr] md:items-start">
          <article>
            <p className="text-[11px] uppercase tracking-[0.34em] text-secondary md:text-xs">
              Contact
            </p>
            <h1
              className={`${headingFont.className} mt-3 text-4xl font-extrabold tracking-wide md:text-6xl`}
            >
              Get in touch
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-secondary">
              For engineering work, collaborations, or questions about something
              I wrote — email is best. I read everything.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <TrackedLink
                href={`mailto:${emailAddress}`}
                eventName="contact_click"
                eventParams={{ channel: "email" }}
                className="animation border-accent1/20 bg-accent1/10 hover:bg-accent1/15 inline-flex min-h-11 items-center rounded-full border px-5 py-2.5 text-sm font-semibold tracking-[0.14em] text-primary hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(var(--accent-color-1-rgb),0.12)]"
              >
                Email me
              </TrackedLink>
              <TrackedLink
                href="https://www.linkedin.com/in/man-on-mission/"
                target="_blank"
                rel="noopener noreferrer"
                eventName="contact_click"
                eventParams={{ channel: "linkedin" }}
                className="animation border-primary/10 bg-background/90 hover:bg-accent1/10 inline-flex min-h-11 items-center rounded-full border px-5 py-2.5 text-sm font-semibold tracking-[0.14em] text-primary hover:-translate-y-0.5"
              >
                LinkedIn
              </TrackedLink>
              <TrackedLink
                href="https://github.com/saroj479"
                target="_blank"
                rel="noopener noreferrer"
                eventName="contact_click"
                eventParams={{ channel: "github" }}
                className="animation border-primary/10 bg-background/90 hover:bg-accent1/10 inline-flex min-h-11 items-center rounded-full border px-5 py-2.5 text-sm font-semibold tracking-[0.14em] text-primary hover:-translate-y-0.5"
              >
                GitHub
              </TrackedLink>
            </div>

            <p className="mt-8 text-sm leading-7 text-secondary">
              Prefer something quieter? If you just want to say hi, a short note
              is perfect.
            </p>
          </article>

          <aside className="border-primary/10 bg-background/75 rounded-[32px] border p-6 shadow-[0_26px_60px_rgba(10,18,28,0.08)] backdrop-blur-md">
            <p className="text-[11px] uppercase tracking-[0.32em] text-secondary">
              Quick links
            </p>
            <div className="mt-4 grid gap-3">
              <TrackedLink
                href="/work"
                eventName="contact_click"
                eventParams={{ channel: "work_page" }}
                className="animation border-primary/10 bg-background/90 hover:bg-accent1/10 rounded-2xl border px-4 py-3 font-semibold tracking-[0.12em] text-primary"
              >
                Work
              </TrackedLink>
              <TrackedLink
                href="/about"
                eventName="contact_click"
                eventParams={{ channel: "about_page" }}
                className="animation border-primary/10 bg-background/90 hover:bg-accent1/10 rounded-2xl border px-4 py-3 font-semibold tracking-[0.12em] text-primary"
              >
                About
              </TrackedLink>
              <TrackedLink
                href="/buy-me-a-coffee?amount=2"
                eventName="coffee_click"
                eventParams={{ placement: "contact" }}
                className="animation border-primary/10 bg-background/90 hover:bg-accent1/10 rounded-2xl border px-4 py-3 font-semibold tracking-[0.12em] text-primary"
              >
                Buy me a coffee
              </TrackedLink>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
