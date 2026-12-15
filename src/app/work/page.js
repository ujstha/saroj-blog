import { headingFont } from "@/app/fonts";
import { TrackedLink } from "@/components/TrackedLink";
import { Container, Section } from "@/components/ui";

const DESCRIPTION =
  "A compact index of projects, experiments, and films Saroj has worked on.";

export const metadata = {
  title: "Work",
  description: DESCRIPTION,
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work | Saroj Bartaula",
    description: DESCRIPTION,
    url: "/work",
  },
};

const items = [
  {
    title: "Tenslam Gym",
    href: "https://www.tenslam.com/",
    description: "A Tenslam product exploring movement and training feedback.",
  },
  {
    title: "Language-model training write-up",
    href: "/blogs/i-trained-a-language-model-from-scratch-the-hardest-part-wasn-t-the-transformer",
    description: "Notes from training a small Transformer from scratch.",
  },
  {
    title: "HOME — Where We All Belong",
    href: "https://www.imdb.com/name/nm10841378/",
    description: "My film work and credits (IMDb).",
  },
  {
    title: "Engineering portfolio",
    href: "https://sbartaula.github.io/",
    description:
      "Selected engineering work, experience, and technical writing.",
  },
  {
    title: "Tenslam Vision",
    href: "https://www.tenslamvision.com/",
    description: "Motion intelligence and Physical AI work in progress.",
  },
];

export default function WorkPage() {
  return (
    <Section className="relative overflow-hidden pt-8 md:pt-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,rgba(var(--accent-color-1-rgb),0.14),transparent_60%)]" />
      <Container className="relative">
        <div className="mx-auto max-w-4xl">
          <p className="text-[11px] uppercase tracking-[0.34em] text-secondary md:text-xs">
            Work
          </p>
          <h1
            className={`${headingFont.className} mt-3 text-4xl font-extrabold tracking-wide md:text-6xl`}
          >
            Selected work
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-secondary">
            A small index for recruiters, collaborators, and curious readers.
            These links point to the most concrete places to explore.
          </p>

          <div className="mt-10 grid gap-4">
            {items.map((item) => (
              <article
                key={item.title}
                className="border-primary/10 bg-background/75 hover:border-accent1/30 rounded-[26px] border p-5 shadow-[0_22px_50px_rgba(10,18,28,0.07)] backdrop-blur-md transition"
              >
                <TrackedLink
                  href={item.href}
                  eventName="work_link_click"
                  eventParams={{ label: item.title }}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group inline-flex items-center gap-2 text-lg font-semibold tracking-[0.06em] text-primary"
                >
                  <span className="underline-offset-4 group-hover:text-accent1 group-hover:underline">
                    {item.title}
                  </span>
                  <span className="text-secondary">→</span>
                </TrackedLink>
                <p className="mt-2 text-sm leading-7 text-secondary md:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
