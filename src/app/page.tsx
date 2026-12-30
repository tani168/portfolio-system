import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { Footer } from "@/components/Footer";
import { TextLink } from "@/components/TextLink";
import { featuredCases } from "@/lib/cases";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <main className="mx-auto box-content flex max-w-page flex-col gap-block px-gutter pt-block pb-section">
        <div className="flex flex-col gap-4 md:gap-6">
          <p className="text-label text-accent">UX/UI designer · Prague</p>
          <h1 className="max-w-6xl text-display">
            Digital products for publishers, libraries, archives and education.
          </h1>
          <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="flex max-w-text flex-col gap-4 md:gap-2">
              <p className="text-lead">
                I turn large bodies of content into clear, accessible
                structures, so people find what they need quickly.
              </p>
              <p className="text-caption text-ink-muted">
                Open to remote or hybrid team roles and freelance projects.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-6">
              <Button href="/work" size="lg">
                View work
              </Button>
              <TextLink href={`mailto:${site.email}`}>
                Email me <span aria-hidden="true">→</span>
              </TextLink>
            </div>
          </div>
        </div>

        <section id="cases" aria-labelledby="selected-work">
          <h2 id="selected-work" className="sr-only">
            Selected work
          </h2>
          <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
            {featuredCases.map((item) => (
              <li key={item.title}>
                {/* The case pages do not exist yet, so the cards stay on this section. */}
                <WorkCard {...item} href="#cases" />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <div id="contact">
        <Footer />
      </div>
    </>
  );
}
