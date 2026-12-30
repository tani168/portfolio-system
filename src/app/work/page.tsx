import type { Metadata } from "next";
import { CaseCard } from "@/components/CaseCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { featuredCases, graphicCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Work — Tetiana Tukash",
  description: "UX/UI case studies and graphic design work.",
};

const groups = [
  { id: "ux-ui", title: "UX/UI", items: featuredCases },
  { id: "graphic-design", title: "Graphic design", items: graphicCases },
];

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className="mx-auto box-content max-w-page px-gutter pt-10 pb-section">
        <h1 className="text-display">Work</h1>

        {groups.map(({ id, title, items }) => (
          <section key={id} aria-labelledby={id} className="mt-section">
            <h2 id={id} className="text-heading">
              {title}
            </h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {items.map((item) => (
                <li key={item.href}>
                  <CaseCard {...item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
