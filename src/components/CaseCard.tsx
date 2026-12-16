import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

type CaseCardProps = {
  title: string;
  summary: string;
  href: string;
  cover?: StaticImageData;
};

// The title is the only link; its ::after stretches it over the whole card,
// so screen readers hear a short link name.
export function CaseCard({ title, summary, href, cover }: CaseCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface transition-colors hover:border-line-strong has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent">
      {cover ? (
        // Decorative: the title and summary already say what the project is.
        <Image
          src={cover}
          alt=""
          className="aspect-[4/3] w-full object-cover"
          sizes="(min-width: 768px) 33vw, 100vw"
        />
      ) : (
        <div aria-hidden className="aspect-[4/3] bg-line" />
      )}
      <div className="p-5">
        <h3 className="text-xl">
          <Link
            href={href}
            className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-accent"
          >
            {title}
          </Link>
        </h3>
        <p className="mt-2 text-muted">{summary}</p>
      </div>
    </article>
  );
}
