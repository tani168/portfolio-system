import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export type WorkCardProps = {
  /** Назва роботи. Вона ж посилання на всю картку. */
  title: string;
  /** Короткий опис, одне-два речення. */
  summary: string;
  /** Адреса сторінки роботи. */
  href: string;
  /** Обкладинка (імпорт з `src/assets`). Без неї лишається порожнє місце. */
  cover?: StaticImageData;
  /** Номер роботи в мітці, наприклад `№ 01`. */
  number?: string;
  /** Тип роботи в мітці, наприклад `Mobile app`. */
  type?: string;
};

/** Картка роботи: обкладинка, мітка, назва й короткий опис. Клікабельна вся. */
export function WorkCard({
  title,
  summary,
  href,
  cover,
  number,
  type,
}: WorkCardProps) {
  // The title is the only link; its ::after stretches it over the whole card,
  // so screen readers hear a short link name.
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-102">
      {cover ? (
        // Decorative: the title and summary already say what the project is.
        <Image
          src={cover}
          alt=""
          className="aspect-cover w-full object-cover object-top"
          sizes="(min-width: 768px) 33vw, 100vw"
        />
      ) : (
        <div aria-hidden className="aspect-cover bg-line" />
      )}
      <div className="flex flex-col gap-2 p-6">
        {(number || type) && (
          <p className="flex gap-3 text-label uppercase">
            {number && <span className="text-accent">{number}</span>}
            {type && <span className="text-ink-muted">{type}</span>}
          </p>
        )}
        <h3 className="text-title">
          <Link
            href={href}
            className="transition-colors after:absolute after:inset-0 focus-visible:outline-none group-hover:text-accent"
          >
            {title}
          </Link>
        </h3>
        <p className="text-body text-ink-muted">{summary}</p>
      </div>
    </article>
  );
}
