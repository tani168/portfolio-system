import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CaseCard } from "@/components/CaseCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TextLink } from "@/components/TextLink";
import { featuredCases } from "@/lib/cases";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Components — Tetiana Tukash",
  robots: { index: false },
};

export default function ComponentsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-page px-gutter py-section">
        <h1 className="text-display">Components</h1>

        <h2 className="mt-section text-2xl">Button</h2>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button href={`mailto:${site.email}`}>Email me</Button>
          <Button href="/work" variant="secondary">
            See my work
          </Button>
        </div>

        <h2 className="mt-section text-2xl">Text link</h2>
        <p className="mt-6 max-w-text">
          Read <TextLink href="/about">how I got from archives to UX/UI</TextLink>
          .
        </p>

        <h2 className="mt-section text-2xl">Case card</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {featuredCases.map((item) => (
            <li key={item.href}>
              <CaseCard {...item} />
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
