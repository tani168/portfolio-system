import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TextLink } from "@/components/TextLink";
import { featuredCases } from "@/lib/cases";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto box-content max-w-page px-gutter pt-10 pb-section">
        <h1 className="max-w-4xl text-display">
          Digital products for publishers, libraries, archives and education.
        </h1>
        <p className="mt-4 max-w-text text-lead">
          I turn large bodies of content into clear, accessible structures, so
          people find what they need quickly.
        </p>
        <p className="mt-2 text-ink-muted">
          Open to remote or hybrid team roles and freelance projects.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href="/work">See my work</Button>
          <TextLink href={`mailto:${site.email}`}>Email me</TextLink>
        </div>

        <section aria-labelledby="selected-work" className="mt-10">
          <h2 id="selected-work" className="sr-only">
            Selected work
          </h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {featuredCases.map((item) => (
              <li key={item.href}>
                <WorkCard {...item} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
