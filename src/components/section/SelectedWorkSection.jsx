import { headingFont } from "@/app/fonts";
import { TrackedLink } from "@/components/TrackedLink";
import { Container, Section } from "@/components/ui";

const workLinks = [
  {
    title: "Tenslam Gym",
    href: "https://www.tenslam.com/",
    meta: "Product",
  },
  {
    title: "Language-model write-up",
    href: "/blogs/i-trained-a-language-model-from-scratch-the-hardest-part-wasn-t-the-transformer",
    meta: "Writing",
  },
  {
    title: "HOME — Where We All Belong",
    href: "https://www.imdb.com/name/nm10841378/",
    meta: "Film",
  },
  {
    title: "Engineering portfolio",
    href: "https://sbartaula.github.io/",
    meta: "Portfolio",
  },
  {
    title: "Tenslam Vision",
    href: "https://www.tenslamvision.com/",
    meta: "Company",
  },
];

export function SelectedWorkSection() {
  return (
    <Section className="relative overflow-hidden pt-4 md:pt-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(var(--accent-color-1-rgb),0.10),transparent_60%)]" />
      <Container className="relative">
        <div className="border-primary/10 bg-background/75 overflow-hidden rounded-[30px] border p-5 shadow-[0_24px_52px_rgba(10,18,28,0.07)] backdrop-blur-sm md:p-8">
          <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.34em] text-secondary">
                A quick index
              </p>
              <h2
                className={`mt-2 text-3xl font-bold tracking-[0.04em] md:text-4xl ${headingFont.className}`}
              >
                Selected work
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-secondary md:text-base">
              A few places to explore what I build and make.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {workLinks.map((item) => (
              <TrackedLink
                key={item.title}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                eventName="work_link_click"
                eventParams={{ label: item.title, placement: "home" }}
                className="animation border-primary/10 bg-background/90 hover:bg-accent1/10 flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-left"
              >
                <div>
                  <div className="text-sm font-semibold tracking-[0.10em] text-primary">
                    {item.title}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-secondary">
                    {item.meta}
                  </div>
                </div>
                <span className="text-secondary">→</span>
              </TrackedLink>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
